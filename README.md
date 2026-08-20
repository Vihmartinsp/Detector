# 👤 Detector de Rosto com Inteligência Artificial

Um sistema web interativo em tempo real que utiliza Visão Computacional e Inteligência Artificial para detectar rostos através da webcam do usuário e realizar validação de acesso.

---

## 📸 Como Funciona

1. **Carregamento da IA**: Ao abrir a página, o sistema baixa e inicializa os modelos WebAssembly/TFLite da tecnologia MediaPipe.
2. **Ativação da Câmera**: O usuário clica no botão para ligar a câmera do seu dispositivo.
3. **Análise Contínua**: O modelo de Visão Computacional processa o vídeo quadro a quadro (`requestAnimationFrame`).
4. **Feedback Visual**:
   - 🟢 **Acesso Liberado!!** (Fundo Verde): Se um rosto for detectado no campo da câmera.
   - 🔴 **Acesso Negado!** (Fundo Vermelho): Se nenhum rosto for detectado na imagem.

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Descrição |
| :--- | :--- |
| **HTML5** | Estruturação simples e limpa da aplicação, com exibição de vídeo e botão de ação. |
| **CSS3** | Estilização moderna com bordas arredondadas, efeitos de *hover* e transições dinâmicas de cores de fundo. |
| **JavaScript (ES6+)** | Lógica de controle do fluxo assíncrono, manipulação de webcam via `navigator.mediaDevices` e uso de ES Modules. |
| **MediaPipe (Google)** | Biblioteca `@mediapipe/tasks-vision` com o modelo *BlazeFace* (`blaze_face_short_range`) para detecção facial de alta performance e baixa latência no navegador. |

---

## 💻 Trecho Principal do Código (`script.js`)

Abaixo está o trecho responsável por analisar o fluxo de vídeo e aplicar as regras de acesso em tempo real:

```javascript
function detectarRosto() {
    if (!cameraLigada || !detector) {
        return;
    }

    if (camera.readyState >= 2) {
        // Analisa o frame atual do vídeo
        const resultado = detector.detectForVideo(
            camera,
            performance.now()
        );

        // Validação da detecção de rosto
        if (resultado.detections.length > 0) {
            mensagem.innerHTML = "Acesso Liberado!!";
            document.body.style.background = "green";
        } else {
            mensagem.innerHTML = "Acesso Negado!";
            document.body.style.background = "red";
        }
    }

    // Mantém a verificação contínua em cada frame
    requestAnimationFrame(detectarRosto);
}
