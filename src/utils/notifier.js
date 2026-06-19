// ./src/utils/notifier.js

// On crée des fonctions prêtes à l'emploi avec le style d'AgriSemence
export const notify = {
  success(message) {
    Toastify({
      text: message,
      duration: 4000,
      gravity: "top",
      position: "right",
      style: {
        background: "linear-gradient(to right, #2ecc71, #27ae60)", // Vert succès
      },
    }).showToast();
  },

  error(message) {
    Toastify({
      text: message,
      duration: 4000,
      gravity: "top",
      position: "right",
      style: {
        background: "linear-gradient(to right, #e74c3c, #c0392b)", // Rouge erreur
      },
    }).showToast();
  },

  info(message) {
    Toastify({
      text: message,
      duration: 3000,
      gravity: "top",
      position: "right",
      style: {
        background: "linear-gradient(to right, #3498db, #2980b9)", // Bleu info
      },
    }).showToast();
  }
};