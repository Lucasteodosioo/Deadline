# Deadline

Um app pequeno para o computador. Ele mostra a contagem regressiva até a entrega de cada trabalho, fica rodando na bandeja do sistema e avisa quando o prazo está chegando.

## Passo a passo

### 1. Instale o Node.js (só uma vez)
Baixe a versão **LTS** em https://nodejs.org e instale com as opções padrão.

### 2. Abra a pasta do projeto no terminal
- **Windows:** abra a pasta `deadline` no Explorador de Arquivos, clique na barra de endereço, digite `cmd` e aperte Enter.
- **Mac:** abra o Terminal, digite `cd ` (com espaço), arraste a pasta para a janela e aperte Enter.

### 3. Baixe as dependências (só uma vez)
```
npm install
```

### 4. Teste o app
```
npm start
```
A janela abre. Se você fechar a janela, o app continua rodando na bandeja: perto do relógio no Windows, ou na barra de menus no Mac.

### 5. Gere o instalador
```
npm run build
```
O instalador fica na pasta `dist`:
- **Windows:** `Deadline Setup 1.0.0.exe`
- **Mac:** `Deadline-1.0.0.dmg`

Instale como qualquer programa. Depois disso, não precisa mais do terminal.

> **Aviso de segurança na primeira vez:** o app não tem assinatura digital, que é paga.
> - **Windows:** clique em "Mais informações" e depois em "Executar assim mesmo".
> - **Mac:** clique com o botão direito no app, escolha "Abrir" e confirme.

## O que ele faz
- Mostra uma contagem regressiva ao vivo para cada trabalho.
- Muda de cor conforme o prazo: verde (mais de 3 dias), amarelo (menos de 3 dias), vermelho (menos de 24 horas ou atrasado).
- Tem uma barra que mostra quanto do tempo já passou desde que você cadastrou o trabalho.
- Avisa com uma notificação do sistema quando faltam 3 dias, 1 dia, 3 horas, 1 hora e na hora da entrega.
- Tem o botão 📌, que deixa a janela sempre por cima das outras.
- No menu do ícone da bandeja, você pode marcar "Abrir quando o computador ligar".
- Mostra o próximo prazo ao passar o mouse sobre o ícone da bandeja.

## Arquivos
| Arquivo | Para que serve |
|---|---|
| `main.js` | Cria a janela, o ícone da bandeja e as notificações |
| `preload.js` | Faz a ponte segura entre a janela e o sistema |
| `index.html` | A interface: lista, formulário e contagem regressiva |
| `icons/` | Ícone do app e da bandeja |
| `package.json` | Nome, versão e configuração do instalador |

Os trabalhos ficam salvos no próprio computador, na pasta de dados do app.
