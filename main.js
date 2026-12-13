const audios = document.querySelectorAll('audio');

audios.forEach((audio, i) => {
 const name = (audio.dataset.lesson || 'audio' + (i + 1)).replace(/-/g, '_');
 
 // When someone presses play
 audio.addEventListener('play', () => {
  // 1. Pause every other audio
  audios.forEach(other => {
   if (other !== audio) other.pause();
  });
  
  // 2. Send the play event to GA4
  gtag('event', 'play_' + name);
 });
 
 audio.addEventListener('ended', () => {
  gtag('event', 'finished_' + name);
 });
});

const feedbackForm = document.getElementById("feedback-form");
const reactionInput = document.getElementById("reaction");
const reactionButtons = document.querySelectorAll(".react-btn");
const commentBox = document.getElementById("comment");
const submitBtn = document.getElementById("feedback-submit");
const statusText = document.getElementById("feedback-status");

// If this visitor already sent feedback, don't show the form again
try {
 if (localStorage.getItem("feedbackSent")) {
  feedbackForm.innerHTML = "<p>Thanks, you already sent your feedback.</p>";
 }
} catch (e) {
 // localStorage blocked (private mode), just ignore
}

// 1) Tap Like / Dislike
reactionButtons.forEach((btn) => {
 btn.addEventListener("click", () => {
  reactionInput.value = btn.dataset.value;
  
  reactionButtons.forEach((b) => {
   b.setAttribute("aria-pressed", b === btn ? "true" : "false");
  });
  
  statusText.textContent = "";
  statusText.classList.remove("error");
 });
});

// 2) Send the form without reloading the page
feedbackForm.addEventListener("submit", async (event) => {
 event.preventDefault();
 
 // Must pick like or dislike first
 if (!reactionInput.value) {
  statusText.textContent = "Tap Helpful or Not helpful first.";
  statusText.classList.add("error");
  return;
 }
 
 submitBtn.disabled = true;
 submitBtn.textContent = "Sending...";
 statusText.textContent = "";
 statusText.classList.remove("error");
 
 try {
  const response = await fetch("/", {
   method: "POST",
   headers: { "Content-Type": "application/x-www-form-urlencoded" },
   body: new URLSearchParams(new FormData(feedbackForm)).toString(),
  });
  
  if (!response.ok) throw new Error("Request failed");
  
  // Tell Google Analytics (GA4)
  if (typeof gtag === "function") {
   gtag("event", "feedback_submit", {
    reaction: reactionInput.value,
    has_comment: commentBox.value.trim().length > 0,
   });
  }
  
  // Remember so they can't spam it
  try {
   localStorage.setItem("feedbackSent", "yes");
  } catch (e) {}
  
  feedbackForm.innerHTML = "<p>Thank you! Your feedback helps me improve this guide.</p>";
 } catch (error) {
  statusText.textContent = "Couldn't send. Check your network and try again.";
  statusText.classList.add("error");
  submitBtn.disabled = false;
  submitBtn.textContent = "Send feedback";
 }
});
