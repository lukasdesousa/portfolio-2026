
'use client'

import React, { useEffect, useRef, useState } from 'react'
import {
  Avatar,
  Button,
  Drawer,
  Input,
  Tag,
  Tooltip,
} from 'antd'
import {
  MessageOutlined,
  SendOutlined,
  RobotOutlined,
  CloseOutlined,
  UserOutlined,
  StarOutlined,
} from '@ant-design/icons'
import ChatBalloon from './balloon/ChatBalloon'

type Message = {
  id: number
  sender: 'user' | 'ai'
  text: string
}

type ChatProps = {
  projectMode: boolean
  projectTitle?: string
  showChat?: boolean
  setShowChat?: React.Dispatch<React.SetStateAction<boolean>>
}

const Chat = ({
  projectMode,
  projectTitle,
  showChat,
  setShowChat,
}: ChatProps) => {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  const isOpen = projectMode ? Boolean(showChat) : open

  const formattedProjectTitle =
    projectTitle === 'mundocripto'
      ? 'Mundo Cripto'
      : projectTitle

  const showDrawer = () => {
    setOpen(true)
  }

  const onClose = () => {
    setOpen(false)
    setShowChat?.(false)
  }

  const sendMessage = async () => {
    if (!message.trim() || loading) return

    const currentMessage = message.trim()

    const userMessage: Message = {
      id: Date.now(),
      sender: 'user',
      text: currentMessage,
    }

    const updatedMessages = [
      ...messages,
      userMessage,
    ].slice(-20)

    setMessages(updatedMessages)
    setMessage('')
    setLoading(true)

    try {
      const formattedHistory = updatedMessages.map((msg) => ({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text,
      }))

      const response = await fetch('/api/bot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          history: formattedHistory,
          projectTitle: projectMode ? projectTitle : undefined,
        }),
      })

      if (!response.ok) {
        throw new Error('Falha ao conectar com a IA.')
      }

      const data = await response.json()

      const aiMessage: Message = {
        id: Date.now() + 1,
        sender: 'ai',
        text: data.response || 'Não consegui responder agora.',
      }

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ].slice(-20))

    } catch {
      const errorMessage: Message = {
        id: Date.now() + 1,
        sender: 'ai',
        text: 'Não consegui me conectar agora. Tente novamente em instantes.',
      }

      setMessages((prev) => [
        ...prev,
        errorMessage,
      ].slice(-20))

    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    })
  }, [messages, loading])

  return (
    <>
      {/* BOTÃO FLUTUANTE - MODO NORMAL */}
      {!projectMode && (
        <Tooltip title="Converse comigo" placement="left">
          <button
            onClick={showDrawer}
            aria-label="Abrir chat"
            className="
              fixed bottom-6 right-6 z-50
              flex h-14 w-14 items-center justify-center
              rounded-full
              bg-linear-to-br from-blue-600 to-indigo-600
              text-white text-2xl
              shadow-xl shadow-blue-500/25
              transition-all duration-300
              hover:scale-110 hover:shadow-2xl
              active:scale-95
            "
          >
            <MessageOutlined />
          </button>
        </Tooltip>
      )}

      {/* CHAT */}
      <Drawer
        title={
          <div className="flex items-center gap-3 py-1">
           

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold text-zinc-900">
                  Lukinhas Robô
                </span>

                <span className="
                  h-2 w-2 rounded-full bg-emerald-500
                  shadow-[0_0_8px_rgba(16,185,129,0.5)]
                " />
              </div>

              <p className="text-xs font-normal text-zinc-400">
                {projectMode
                  ? `Explorando ${formattedProjectTitle}`
                  : 'Disponível para conversar'}
              </p>
            </div>
          </div>
        }
        placement="right"
        open={isOpen}
        onClose={onClose}
        closable
        closeIcon={<CloseOutlined className="text-zinc-400" />}
        size="min(100vw, 460px)"
        styles={{
          header: {
            padding: '16px 20px',
            borderBottom: '1px solid #f1f1f1',
          },
          body: {
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            background: '#fafafa',
          },
        }}
      >
        <div className="flex h-full min-h-0 flex-col">

          {/* IDENTIFICAÇÃO DO PROJETO */}
          {projectMode && (
            <div className="border-b border-zinc-100 bg-white px-5 py-3">
              <Tag
                color="purple"
                className="m-0! rounded-full! border-0! px-3! py-1! text-xs! font-medium!"
              >
                <StarOutlined className="mr-1" />
                MODO PROJETO
              </Tag>

              <h2 className="mt-2 text-lg font-semibold capitalize text-zinc-800">
                {formattedProjectTitle}
              </h2>

              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                Estou focado neste projeto. Pergunte sobre tecnologias,
                funcionalidades, decisões técnicas e desafios.
              </p>
            </div>
          )}

          {/* MENSAGENS */}
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">

            {messages.length === 0 ? (
              /* TELA INICIAL */
              <div className="
                flex flex-1 flex-col items-center justify-center
                px-7 text-center
              ">
                <div className="
                  mb-5 flex h-16 w-16 items-center justify-center
                  rounded-3xl bg-linear-to-br from-blue-100 to-indigo-100
                  text-3xl text-blue-600
                ">
                  <RobotOutlined />
                </div>

                <h2 className="text-xl font-semibold tracking-tight text-zinc-800">
                  {projectMode
                    ? 'Vamos explorar este projeto?'
                    : 'Qual o papo de hoje?'}
                </h2>

                <p className="mt-3 max-w-xs text-sm leading-6 text-zinc-500">
                  {projectMode
                    ? 'Posso explicar como este projeto funciona, as tecnologias utilizadas e as decisões que tomei durante o desenvolvimento.'
                    : 'Pergunte sobre meus projetos, experiências, tecnologias, objetivos de carreira ou qualquer outra coisa.'}
                </p>

                <div className="
                  mt-7 flex items-center gap-2 rounded-full
                  border border-zinc-200 bg-white px-4 py-2
                  text-xs text-zinc-400 shadow-sm
                ">
                  <StarOutlined className="text-blue-500" />
                  Estou pronto para conversar
                </div>
              </div>
            ) : (
              /* HISTÓRICO */
              <div className="
                flex-1 overflow-y-auto px-4 py-6
                sm:px-5
              ">
                <div className="flex flex-col gap-5">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex items-end gap-2 ${
                        msg.sender === 'user'
                          ? 'justify-end'
                          : 'justify-start'
                      }`}
                    >
                      {msg.sender === 'ai' && (
                        <Avatar
                          size={30}
                          icon={<RobotOutlined />}
                          className="shrink-0! bg-linear-to-br! from-blue-600! to-indigo-600!"
                        />
                      )}

                      <div className={`
                        max-w-[85%] min-w-0
                        ${msg.sender === 'user' ? 'order-1' : ''}
                      `}>
                        <ChatBalloon
                          mode={msg.sender}
                          response={msg.text}
                        />
                      </div>

                      {msg.sender === 'user' && (
                        <Avatar
                          size={30}
                          icon={<UserOutlined />}
                          className="shrink-0! bg-zinc-200! text-zinc-600!"
                        />
                      )}
                    </div>
                  ))}

                  {/* ANIMAÇÃO DE CARREGAMENTO */}
                  {loading && (
                    <div className="flex items-end gap-2">
                      <Avatar
                        size={30}
                        icon={<RobotOutlined />}
                        className="shrink-0! bg-linear-to-br! from-blue-600! to-indigo-600!"
                      />

                      <div className="
                        flex items-center gap-1.5 rounded-2xl
                        rounded-bl-sm border border-zinc-100
                        bg-white px-5 py-4 shadow-sm
                      ">
                        {[0, 1, 2].map((item) => (
                          <span
                            key={item}
                            className="
                              h-2 w-2 rounded-full bg-blue-500
                              animate-bounce
                            "
                            style={{
                              animationDelay: `${item * 0.15}s`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </div>
            )}
          </div>

          {/* ÁREA DE ENVIO */}
          <div className="
            shrink-0 border-t border-zinc-100
            bg-white px-4 pb-3 pt-4 sm:px-5
          ">
            <div className="
              flex items-end gap-2 rounded-2xl
              border border-zinc-200 bg-zinc-50
              p-2 transition-all duration-200
              focus-within:border-blue-400
              focus-within:bg-white
              focus-within:shadow-[0_0_0_3px_rgba(59,130,246,0.08)]
            ">
              <Input.TextArea
                value={message}
                disabled={loading}
                onChange={(e) => setMessage(e.target.value)}
                onPressEnter={(e) => {
                  if (!e.shiftKey) {
                    e.preventDefault()
                    sendMessage()
                  }
                }}
                placeholder="Digite sua mensagem..."
                maxLength={300}
                autoSize={{
                  minRows: 1,
                  maxRows: 5,
                }}
                variant="borderless"
                className="
                  resize-none! bg-transparent!
                  text-sm! shadow-none!
                "
              />

              <Button
                type="primary"
                shape="circle"
                icon={<SendOutlined />}
                disabled={!message.trim() || loading}
                loading={loading}
                onClick={sendMessage}
                aria-label="Enviar mensagem"
                className="
                  mb-0.5! h-10! w-10! shrink-0!
                  border-0! bg-linear-to-br!
                  from-blue-600! to-indigo-600!
                  shadow-md! shadow-blue-500/20!
                  hover:opacity-90!
                "
              />
            </div>

            <p className="mt-3 text-center text-[11px] text-zinc-400">
              Pressione Enter para enviar · Shift + Enter para quebrar linha
            </p>

            <p className="mt-1 text-center text-[10px] text-zinc-300">
              As respostas da IA podem conter imprecisões.
            </p>
          </div>
        </div>
      </Drawer>
    </>
  )
}

export default Chat
