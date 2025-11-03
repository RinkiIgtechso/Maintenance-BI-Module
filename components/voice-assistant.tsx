"use client"

import { useState, useEffect, useRef } from "react"
import { Mic, MicOff, Send, Volume2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useProject } from "@/lib/project-context"
import { ScrollArea } from "@/components/ui/scroll-area"
import { amazonQService } from "@/lib/aws/amazon-q.service"
import { Badge } from "@/components/ui/badge"

interface Message {
  id: string
  type: "user" | "assistant"
  text: string
  timestamp: Date
  sources?: Array<{
    title: string
    excerpt: string
    url?: string
  }>
  confidence?: number
}

export function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState("")
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([])
  const { selectedProject } = useProject()
  const recognitionRef = useRef<any>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initialize Web Speech API
    if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = "es-MX"

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setInputText(transcript)
        handleQuery(transcript)
      }

      recognitionRef.current.onerror = (event: any) => {
        console.error("[v0] Speech recognition error:", event.error)
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }
  }, [])

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  useEffect(() => {
    // Load suggested questions when project changes
    if (selectedProject && isOpen) {
      loadSuggestedQuestions()
    }
  }, [selectedProject, isOpen])

  const loadSuggestedQuestions = async () => {
    if (!selectedProject) return

    try {
      const questions = await amazonQService.getSuggestedQuestions(selectedProject.expediente_code)
      setSuggestedQuestions(questions)
    } catch (error) {
      console.error("[v0] Error loading suggested questions:", error)
    }
  }

  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true)
      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  const handleQuery = async (query: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      text: query,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    setIsProcessing(true)

    try {
      const response = await amazonQService.query({
        query,
        projectId: selectedProject?.expediente_code,
        context: {
          customer: selectedProject?.customer,
          region: selectedProject?.region,
          service_type: selectedProject?.service_type,
          units_count: selectedProject?.units_count,
          costs: selectedProject?.costs,
          availability: selectedProject?.availability,
          sla: selectedProject?.sla,
          profitability: selectedProject?.profitability,
        },
      })

      // Add assistant response
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        text: response.answer,
        timestamp: new Date(),
        sources: response.sources,
        confidence: response.confidence,
      }
      setMessages((prev) => [...prev, assistantMessage])

      // Speak the response
      speakResponse(response.answer)
    } catch (error) {
      console.error("[v0] Error querying Amazon Q:", error)

      // Fallback to local response if Amazon Q fails
      const fallbackResponse = generateFallbackResponse(query.toLowerCase(), selectedProject)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        text: fallbackResponse,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      speakResponse(fallbackResponse)
    } finally {
      setIsProcessing(false)
      setInputText("")
    }
  }

  const generateFallbackResponse = (query: string, project: any): string => {
    if (!project) {
      return "Por favor, selecciona un proyecto primero para poder ayudarte con información específica."
    }

    // Cost-related queries
    if (query.includes("costo") || query.includes("gasto") || query.includes("precio")) {
      if (query.includes("total") || query.includes("cuánto")) {
        return `El costo total de mantenimiento del proyecto ${project.customer} - ${project.expediente_code} es de $${project.costs?.total_maintenance?.toLocaleString() || "N/A"} MXN.`
      }
      if (query.includes("preventivo")) {
        return `El costo de mantenimiento preventivo es de $${project.costs?.preventive?.toLocaleString() || "N/A"} MXN.`
      }
      if (query.includes("correctivo")) {
        return `El costo de mantenimiento correctivo es de $${project.costs?.corrective?.toLocaleString() || "N/A"} MXN.`
      }
    }

    // Units-related queries
    if (query.includes("unidad") || query.includes("vehículo") || query.includes("flota")) {
      if (query.includes("cuántas") || query.includes("cuantas") || query.includes("total")) {
        return `El proyecto ${project.customer} tiene ${project.units_count || "N/A"} unidades en total.`
      }
      if (query.includes("disponible")) {
        return `Actualmente hay ${project.availability?.available || "N/A"} unidades disponibles de ${project.units_count || "N/A"} totales.`
      }
    }

    // Default response
    return `Puedo ayudarte con información sobre costos, unidades, contratos, SLA, proveedores, rentabilidad e inventario del proyecto ${project.customer}. ¿Qué te gustaría saber?`
  }

  const speakResponse = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = "es-MX"
      utterance.rate = 0.9
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleSendMessage = () => {
    if (inputText.trim() && !isProcessing) {
      handleQuery(inputText)
    }
  }

  const handleSuggestedQuestion = (question: string) => {
    setInputText(question)
    handleQuery(question)
  }

  return (
    <>
      {/* Floating Action Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-r from-primary to-secondary shadow-lg hover:shadow-xl transition-all duration-300 z-50"
        size="icon"
      >
        <Mic className="h-6 w-6" />
      </Button>

      {/* Voice Assistant Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[85vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-primary" />
              Asistente de Voz - Amazon Q
            </DialogTitle>
            {selectedProject && (
              <p className="text-sm text-muted-foreground">
                Proyecto: {selectedProject.customer} - {selectedProject.expediente_code}
              </p>
            )}
          </DialogHeader>

          {/* Messages Area */}
          <ScrollArea className="flex-1 pr-4 min-h-0" ref={scrollRef}>
            <div className="space-y-4">
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground py-6">
                  <Mic className="h-10 w-10 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">Haz clic en el micrófono o escribe tu pregunta</p>
                  <p className="text-xs mt-2">Powered by Amazon Q - Consultas inteligentes sobre tu proyecto</p>

                  {suggestedQuestions.length > 0 && (
                    <div className="mt-4">
                      <p className="text-sm font-medium mb-2">Preguntas sugeridas:</p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {suggestedQuestions.map((question, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => handleSuggestedQuestion(question)}
                            className="text-xs"
                          >
                            {question}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-lg px-4 py-3 ${
                      message.type === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.text}</p>

                    {message.type === "assistant" && message.confidence && (
                      <div className="mt-2 flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          Confianza: {message.confidence}%
                        </Badge>
                      </div>
                    )}

                    {message.sources && message.sources.length > 0 && (
                      <div className="mt-3 space-y-2 border-t border-border/50 pt-2">
                        <p className="text-xs font-medium opacity-70">Fuentes:</p>
                        {message.sources.map((source, index) => (
                          <div key={index} className="text-xs opacity-80">
                            <p className="font-medium">{source.title}</p>
                            <p className="text-xs opacity-70">{source.excerpt}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <p className="text-xs opacity-70 mt-2">
                      {message.timestamp.toLocaleTimeString("es-MX", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}

              {isProcessing && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-lg px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <p className="text-sm text-muted-foreground">Consultando Amazon Q...</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="flex gap-2 pt-4 border-t">
            <Button
              onClick={isListening ? stopListening : startListening}
              variant={isListening ? "destructive" : "outline"}
              size="icon"
              className="shrink-0"
              disabled={isProcessing}
            >
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </Button>
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Escribe tu pregunta..."
              className="flex-1"
              disabled={isProcessing}
            />
            <Button
              onClick={handleSendMessage}
              size="icon"
              className="shrink-0"
              disabled={isProcessing || !inputText.trim()}
            >
              {isProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
