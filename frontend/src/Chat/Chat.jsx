import React from 'react'
import data from '../data';
const myHtml = '';
const Chat = () => {
  <>
    const myHtml = '
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0, minimum-scale=1.0"
  />
  <title>Chat Tupi | Spring Boot + WebSocket</title>
  <link rel="stylesheet" href="/css/main.css" />
  <noscript>
    &lt;h2&gt;Opa! Parece que este browser não suporta JavaScript&lt;/h2&gt;
  </noscript>
  <div id="username-page">
    <div className="username-page-container">
      <h1 className="title">Digite seu nome</h1>
      <form id="usernameForm" name="usernameForm">
        <div className="form-group">
          <input
            type="text"
            id="name"
            placeholder="Nome"
            autoComplete="off"
            className="form-control"
          />
        </div>
        <div className="form-group">
          <button type="submit" className="accent username-submit">
            Comece a conversar
          </button>
        </div>
      </form>
    </div>
  </div>
  <div id="chat-page" className="hidden">
    <div className="chat-container">
      <div className="chat-header">
        <h2>ChatBox Tupi</h2>
      </div>
      <div className="connecting">Conectando ao chat...</div>
      <ul id="messageArea"></ul>
      <form id="messageForm" name="messageForm" nameform="messageForm">
        <div className="form-group">
          <div className="input-group clearfix">
            <input
              type="text"
              id="message"
              placeholder="Digite uma mensagem..."
              autoComplete="off"
              className="form-control"
            />
            <button type="submit" className="primary">
              Enviar
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
  ';
  </>
  return (
    <div dangerouslySetInnerHTML={ {__html: myHtml} } />
  )
}

export default Chat