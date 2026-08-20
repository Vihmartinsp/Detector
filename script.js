import {
    FaceDetector,
    FilesetResolver
} from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest";

const camera = document.getElementById("camera");
const mensagem = document.getElementById("mensagem");
const botaoCamera = document.getElementById("botaoCamera");

let detector = null;
let cameraLigada = false;


// ==============================
// CARREGAR DETECTOR
// ==============================

async function carregarDetector() {

    try {

        mensagem.innerHTML = "Carregando o detector de rosto...";
        botaoCamera.disabled = true;

        const vision = await FilesetResolver.forVisionTasks(
            "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );

        detector = await FaceDetector.createFromOptions(
            vision,
            {
                baseOptions: {
                    modelAssetPath:
                        "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite"
                },

                runningMode: "VIDEO"
            }
        );

        console.log("Detector carregado!");

        mensagem.innerHTML = "Detector pronto!";
        botaoCamera.disabled = false;

    } catch (erro) {

        console.error("Erro ao carregar o detector:", erro);

        mensagem.innerHTML = "Erro ao carregar o detector.";

    }
}


// ==============================
// ABRIR CÂMERA
// ==============================

async function abrirCamera() {

    try {

        const stream = await navigator.mediaDevices.getUserMedia({
            video: true
        });

        camera.srcObject = stream;

        cameraLigada = true;

        mensagem.innerHTML = "Câmera ligada!";

        detectarRosto();

    } catch (erro) {

        console.error("Erro ao abrir câmera:", erro);

        mensagem.innerHTML =
            "Não foi possível ligar a câmera.";

    }
}


// ==============================
// DETECTAR ROSTO
// ==============================

function detectarRosto() {

    if (!cameraLigada || !detector) {
        return;
    }

    if (camera.readyState >= 2) {

        const resultado = detector.detectForVideo(
            camera,
            performance.now()
        );

        if (resultado.detections.length > 0) {

            mensagem.innerHTML = "Acesso Liberado!!"
            document.body.style.background = "green"
            
            

        } else {

            mensagem.innerHTML = "Acesso Negado!";
            document.body.style.background = "Red"

        }
    }

    requestAnimationFrame(detectarRosto);
}


// ==============================
// BOTÃO
// ==============================

botaoCamera.addEventListener(
    "click",
    abrirCamera
);


// ==============================
// INICIAR
// ==============================

carregarDetector();