// import "./style.css";

// let recognition = null;
// let typingTimer = null;

// const menu = [
//   { name: "Chicken Biryani", price: 220 },
//   { name: "Parotta & Curry", price: 180 },
//   { name: "Chicken Noodles", price: 200 },
//   { name: "Chicken Fried Rice", price: 180 },
//   { name: "Fried Chicken", price: 250 },
//   { name: "Fish Fry", price: 220 },
//   { name: "Chicken 65", price: 190 },
//   { name: "Pepper Chicken", price: 240 },
//   { name: "Idly", price: 40 },
//   { name: "Dosa", price: 60 },
//   { name: "Poori", price: 70 },
//   { name: "Masala Dosa", price: 90 }
// ];

// let step = 0;

// let order = {
//   customer_name: "",
//   phone_number: "",
//   order_type: "",
//   delivery_address: "",
//   ordered_items: "",
//   quantity: 1,
//   estimated_time: "",
//   status: "Pending"
// };

// window.startOrder = async function () {

//   step = 1;

//   order = {
//     customer_name: "",
//     phone_number: "",
//     order_type: "",
//     delivery_address: "",
//     ordered_items: "",
//     quantity: 1,
//     estimated_time: "",
//     status: "Pending"
//   };

//   document.getElementById("chatBox").innerHTML = "";
//   updateProgress(1);
//   setAgentStatus("Step 1 of 6 — your name");

//  await botSay("Welcome to Banana Leaf Restaurant 🍃", 200);
//  await botSay("We're delighted to serve you today.");
//  await botSay("May I know your name?");

//   startVoice();
// };

// function setAgentStatus(text) {
//   const status = document.getElementById("agent-status");
//   if (status) status.textContent = text;
// }

// function updateProgress(stepNum) {
//   const fill = document.getElementById("progressFill");
//   if (fill) fill.style.width = Math.min(100, (stepNum / 6) * 100) + "%";
// }

// /* ---------- delivery / pickup time estimate ---------- */
// function estimateTime(type, address) {
//   if (type === "Pickup") {
//     const min = 12 + Math.floor(Math.random() * 4);   // 12-15
//     const max = min + 8;                                // +8 mins window
//     return `${min}-${max} mins (ready for pickup)`;
//   }

//   // Delivery: base time + a small variation based on address length
//   // (longer / farther-sounding address -> slightly longer estimate)
//   const lengthFactor = Math.min(15, Math.floor((address || "").length / 6));
//   const min = 28 + lengthFactor + Math.floor(Math.random() * 5);
//   const max = min + 12;
//   return `${min}-${max} mins`;
// }

// /* ---------- typing indicator + delayed bot reply ---------- */
// function showTyping() {
//   const chatBox = document.getElementById("chatBox");
//   const t = document.createElement("div");
//   t.className = "msg msg-bot";
//   t.id = "typingBubble";
//   t.innerHTML = `
//     <span class="msg-avatar">🍃</span>
//     <span class="msg-text typing-dots"><span></span><span></span><span></span></span>
//   `;
//   chatBox.appendChild(t);
//   chatBox.scrollTop = chatBox.scrollHeight;
// }

// function hideTyping() {
//   const t = document.getElementById("typingBubble");
//   if (t) t.remove();
// }

// function botSay(text, delay = 550, quickReplies = null) {
//   return new Promise((resolve) => {
//     showTyping();
//     clearTimeout(typingTimer);
//     typingTimer = setTimeout(() => {
//       hideTyping();
//       appendMessage(`🤖 ${text}`);
//       if (quickReplies) addQuickReplies(quickReplies);
//       resolve();
//     }, delay);
//   });
// }

// /* ---------- quick reply chips ---------- */
// function addQuickReplies(options) {
//   const chatBox = document.getElementById("chatBox");
//   const wrap = document.createElement("div");
//   wrap.className = "quick-replies";

//   options.forEach((opt) => {
//     const btn = document.createElement("button");
//     btn.className = "chip-btn";
//     btn.type = "button";
//     btn.textContent = opt;
//     btn.onclick = () => {
//       document.getElementById("userInput").value = opt;
//       wrap.querySelectorAll("button").forEach((b) => (b.disabled = true));
//       wrap.classList.add("used");
//       sendMessage();
//     };
//     wrap.appendChild(btn);
//   });

//   chatBox.appendChild(wrap);
//   chatBox.scrollTop = chatBox.scrollHeight;
// }

// function appendMessage(message) {

//   const chatBox = document.getElementById("chatBox");

//   const raw = message.trim();

//   let type = "bot";
//   let text = raw;

//   if (raw.startsWith("👤")) {
//     type = "user";
//     text = raw.replace("👤", "").trim();
//   } else if (raw.startsWith("🤖")) {
//     type = "bot";
//     text = raw.replace("🤖", "").trim();
//   } else if (
//     raw.startsWith("🎤") ||
//     raw.startsWith("✅") ||
//     raw.startsWith("❌")
//   ) {
//     type = "system";
//     text = raw;
//   }

//   const bubble = document.createElement("div");

//   if (type === "system") {
//     bubble.className = "msg msg-system";
//     bubble.textContent = text;
//   } else {
//     bubble.className = "msg " + (type === "user" ? "msg-user" : "msg-bot");
//     bubble.innerHTML = `
//       <span class="msg-avatar">${type === "user" ? "🧑" : "🍃"}</span>
//       <span class="msg-text"></span>
//     `;
//     bubble.querySelector(".msg-text").textContent = text;
//   }

//   chatBox.appendChild(bubble);

//   chatBox.scrollTop = chatBox.scrollHeight;
// }

// window.sendMessage = function () {

//   if (step === 0) {

//     appendMessage(
//       "🤖 Please click Start AI Order first."
//     );

//     return;

//   }

//   const input =
//     document.getElementById("userInput");

//   const value =
//     input.value.trim();

//   if (!value) return;

//   appendMessage(`👤 ${value}`);

//   processMessage(value);

//   input.value = "";
// };

// function processMessage(value) {

//   if (step === 1) {

//     order.customer_name = value;

//     updateProgress(2);
//     setAgentStatus("Step 2 of 6 — phone number");
//     botSay("Please tell your phone number.");

//     return step = 2;

//   }

//   if (step === 2) {

//     order.phone_number = value;

//     updateProgress(3);
//     setAgentStatus("Step 3 of 6 — pickup or delivery");
//     botSay("Pickup or Delivery?", 550, ["Pickup", "Delivery"]);

//     return step = 3;

//   }

//   if (step === 3) {

//     const type =
//       value.toLowerCase().trim();

//     if (
//       type === "pickup" ||
//       type === "pick up"
//     ) {

//       order.order_type = "Pickup";
//       order.estimated_time = estimateTime("Pickup");

//       updateProgress(5);
//       setAgentStatus("Step 4 of 6 — your order");

//       botSay(`Got it — pickup. Your order will be ready in ${order.estimated_time}.`).then(() => {
//         botSay("What would you like to order?", 500, menu.map(m => `${m.name} (₹${m.price})`));
//       });

//       return step = 5;
//     }

//     if (type === "delivery") {

//       order.order_type = "Delivery";

//       updateProgress(4);
//       setAgentStatus("Step 4 of 6 — delivery address");
//       botSay("Please tell your delivery address.");

//       return step = 4;
//     }

//     botSay("Please say Pickup or Delivery.", 400, ["Pickup", "Delivery"]);

//     return;

//   }

//   if (step === 4) {

//     order.delivery_address = value;
//     order.estimated_time = estimateTime("Delivery", value);

//     updateProgress(5);
//     setAgentStatus("Step 5 of 6 — your order");

//     botSay(`Thanks! Estimated delivery time to this address: ${order.estimated_time}.`).then(() => {
//       botSay("What would you like to order?", 500, menu.map(m => `${m.name} (₹${m.price})`));
//     });

//     return step = 5;

//   }

//   if (step === 5) {

//     const foundItem =
//       menu.find(item =>
//         value.toLowerCase().includes(
//           item.name.toLowerCase()
//         )
//       );

//     if (!foundItem) {

//       botSay(
//         "Item not found in menu. Please pick one below.",
//         400,
//         menu.map(m => `${m.name} (₹${m.price})`)
//       );

//       return;
//     }

//     const qtyMatch =
//       value.match(/\d+/);

//     order.quantity =
//       qtyMatch
//         ? parseInt(qtyMatch[0])
//         : 1;

//     order.ordered_items =
//       foundItem.name;

//     updateProgress(6);
//     setAgentStatus("Step 6 of 6 — confirm");

//     botSay(
//       `Order Summary
// Name: ${order.customer_name}
// Phone: ${order.phone_number}
// Order Type: ${order.order_type}
// Address: ${order.delivery_address || "N/A"}
// Item: ${order.ordered_items}
// Quantity: ${order.quantity}
// Estimated Time: ${order.estimated_time}

// Please say CONFIRM to place the order, or Cancel to start over.`,
//       500,
//       ["CONFIRM", "Cancel"]
//     );

//     return step = 6;

//   }

//   if (step === 6) {

//     const decision = value.toLowerCase().trim();

//     if (decision === "cancel") {

//       botSay("Order cancelled. Tap Start AI Order to begin again.");
//       updateProgress(0);
//       setAgentStatus("Order cancelled");
//       step = 0;
//       return;
//     }

//     if (decision !== "confirm") {

//       botSay("Please say CONFIRM or Cancel.", 400, ["CONFIRM", "Cancel"]);

//       return;
//     }

//     saveOrder();
//   }
// }

// async function saveOrder() {

//   setAgentStatus("Placing your order...");

//    await botSay(
//     "🍃 We're placing your order now. This will only take a few seconds. Please keep this window open."
//   );

//   const payload = {

//     customer_name:
//       order.customer_name,

//     phone_number:
//       order.phone_number,

//     ordered_items:
//       order.ordered_items,

//     quantity:
//       order.quantity,

//     order_type:
//       order.order_type,

//     delivery_address:
//       order.delivery_address,

//     estimated_time:
//       order.estimated_time,

//     status:
//       order.status

//   };

//   try {

//     const response =
//       await fetch(
//         "https://bwtn8n.blackwinstech.com/webhook/23c087ff-018c-4cb2-9614-7dad92ee0e3f",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type":
//               "application/json"
//           },
//           body:
//             JSON.stringify(payload)
//         }
//       );

//     if (response.ok) {

//       appendMessage(
//         "✅ Order Placed Successfully!"
//       );

//       await botSay(
//         order.order_type === "Pickup"
//           ? `Your order will be ready for pickup in ${order.estimated_time}. See you soon! 🍃`
//           : `Your order is on its way! Estimated delivery time: ${order.estimated_time}. 🍃`
//       );

//       updateProgress(100);
//       setAgentStatus("Order placed 🎉 — tap Start AI Order to order again");

//       if (recognition) {
//         recognition.stop();
//       }

//       step = 0;

//     } else {

//       appendMessage(
//         "❌ Failed to place order."
//       );

//       setAgentStatus("Something went wrong — try again");
//     }

//   } catch (error) {

//     console.error(error);

//     appendMessage(
//       "❌ Error connecting to server."
//     );

//     setAgentStatus("Connection error — try again");

//   }
// }

// window.startVoice = function () {

//   if (!("webkitSpeechRecognition" in window)) {
//     appendMessage("❌ Voice recognition is not supported in this browser.");
//     return;
//   }

//   if (recognition) {
//     recognition.stop();
//   }

//   recognition =
//     new webkitSpeechRecognition();

//   recognition.lang = "en-IN";
//   recognition.continuous = true;
//   recognition.interimResults = false;

//   recognition.start();

//   appendMessage(
//     "🎤 Voice Assistant Started"
//   );

//   const micBtn = document.getElementById("micBtn");

//   recognition.onstart = function () {
//     if (micBtn) micBtn.classList.add("listening");
//     setAgentStatus("Listening...");
//   };

//   recognition.onresult =
//     function (event) {

//       const transcript =
//         event.results[
//           event.results.length - 1
//         ][0].transcript;

//       document.getElementById(
//         "userInput"
//       ).value = transcript;

//       sendMessage();
//     };

//   recognition.onerror =
//     function (event) {

//       console.log(
//         "Voice Error:",
//         event.error
//       );
//     };

//   recognition.onend = function () {
//     if (micBtn) micBtn.classList.remove("listening");
//   };

// };

import "./style.css";
import { getMenu, addOrder, startChat, logChat, updateChat } from "./store.js";

let recognition = null;
let typingTimer = null;
let chatId = null;        // current conversation id (for dashboard logs)
let voiceOn = false;      // mic + bot speech enabled
let botSpeaking = false;  // ignore mic while bot talks (avoid echo)
let ignoreUntil = 0;

/* menu comes from the dashboard-managed store */
const allItems = () => getMenu();
const availableItems = () => getMenu().filter((m) => m.available);
const menuChips = () => availableItems().map((m) => `${m.name} (₹${m.price})`);

let step = 0;
let order = blankOrder();

function blankOrder() {
  return {
    customer_name: "",
    phone_number: "",
    order_type: "",
    delivery_address: "",
    ordered_items: "",
    quantity: 1,
    estimated_time: "",
    status: "Pending"
  };
}

/* ---------- text helpers ---------- */
const norm = (s) =>
  String(s)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const NUM_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };

// FIX: price in "(₹220)" and numbers inside item names ("Chicken 65") are no longer read as quantity
function parseQuantity(raw, itemName) {
  const noPrice = raw
    .replace(/\(.*?\)/g, " ")
    .replace(/₹\s*\d+/g, " ")
    .replace(/\b(rs|rupees?)\.?\s*\d+/gi, " ");
  const rest = norm(noPrice).replace(norm(itemName), " ");

  const num = rest.match(/\b\d{1,2}\b/);
  if (num) return Math.min(Math.max(parseInt(num[0], 10), 1), 50);

  for (const w of rest.split(" ")) if (NUM_WORDS[w]) return NUM_WORDS[w];
  return 1;
}

/* ---------- bot voice (text to speech) ---------- */
function speak(text) {
  if (!voiceOn || !("speechSynthesis" in window)) return Promise.resolve();

  const clean = text
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!clean) return Promise.resolve();

  return new Promise((resolve) => {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "en-IN";
    u.rate = 1;
    botSpeaking = true;
    const done = () => {
      botSpeaking = false;
      ignoreUntil = Date.now() + 1500; // drop late echo results
      resolve();
    };
    u.onend = done;
    u.onerror = done;
    window.speechSynthesis.speak(u);
  });
}

window.startOrder = async function () {
  step = 1;
  order = blankOrder();
  chatId = startChat();

  window.speechSynthesis && window.speechSynthesis.cancel();
  document.getElementById("chatBox").innerHTML = "";
  updateProgress(1);
  setAgentStatus("Step 1 of 6 — your name");

  beginVoice(); // click gesture -> mic permission + speech allowed

  await botSay("Welcome to Banana Leaf Restaurant 🍃", 200);
  await botSay("We're delighted to serve you today.");
  await botSay("May I know your name?");
};

function setAgentStatus(text) {
  const status = document.getElementById("agent-status");
  if (status) status.textContent = text;
}

function updateProgress(stepNum) {
  const fill = document.getElementById("progressFill");
  if (fill) fill.style.width = Math.min(100, (stepNum / 6) * 100) + "%";
}

/* ---------- delivery / pickup time estimate ---------- */
function estimateTime(type, address) {
  if (type === "Pickup") {
    const min = 12 + Math.floor(Math.random() * 4);
    const max = min + 8;
    return `${min}-${max} mins (ready for pickup)`;
  }
  const lengthFactor = Math.min(15, Math.floor((address || "").length / 6));
  const min = 28 + lengthFactor + Math.floor(Math.random() * 5);
  const max = min + 12;
  return `${min}-${max} mins`;
}

/* ---------- typing indicator + delayed bot reply ---------- */
function showTyping() {
  const chatBox = document.getElementById("chatBox");
  const t = document.createElement("div");
  t.className = "msg msg-bot";
  t.id = "typingBubble";
  t.innerHTML = `
    <span class="msg-avatar">🍃</span>
    <span class="msg-text typing-dots"><span></span><span></span><span></span></span>
  `;
  chatBox.appendChild(t);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function hideTyping() {
  const t = document.getElementById("typingBubble");
  if (t) t.remove();
}

// speech = optional shorter text to speak instead of the full message
function botSay(text, delay = 550, quickReplies = null, speech = null) {
  return new Promise((resolve) => {
    showTyping();
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => {
      hideTyping();
      appendMessage(`🤖 ${text}`);
      logChat(chatId, "bot", text);
      if (quickReplies) addQuickReplies(quickReplies);
      speak(speech ?? text).then(resolve);
    }, delay);
  });
}

/* ---------- quick reply chips ---------- */
function addQuickReplies(options) {
  const chatBox = document.getElementById("chatBox");
  const wrap = document.createElement("div");
  wrap.className = "quick-replies";

  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "chip-btn";
    btn.type = "button";
    btn.textContent = opt;
    btn.onclick = () => {
      document.getElementById("userInput").value = opt;
      wrap.querySelectorAll("button").forEach((b) => (b.disabled = true));
      wrap.classList.add("used");
      sendMessage();
    };
    wrap.appendChild(btn);
  });

  chatBox.appendChild(wrap);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function appendMessage(message) {
  const chatBox = document.getElementById("chatBox");
  const raw = message.trim();

  let type = "bot";
  let text = raw;

  if (raw.startsWith("👤")) {
    type = "user";
    text = raw.replace("👤", "").trim();
  } else if (raw.startsWith("🤖")) {
    type = "bot";
    text = raw.replace("🤖", "").trim();
  } else if (raw.startsWith("🎤") || raw.startsWith("✅") || raw.startsWith("❌")) {
    type = "system";
    text = raw;
  }

  const bubble = document.createElement("div");

  if (type === "system") {
    bubble.className = "msg msg-system";
    bubble.textContent = text;
  } else {
    bubble.className = "msg " + (type === "user" ? "msg-user" : "msg-bot");
    bubble.innerHTML = `
      <span class="msg-avatar">${type === "user" ? "🧑" : "🍃"}</span>
      <span class="msg-text"></span>
    `;
    bubble.querySelector(".msg-text").textContent = text;
  }

  chatBox.appendChild(bubble);
  chatBox.scrollTop = chatBox.scrollHeight;
}

window.sendMessage = function () {
  if (step === 0) {
    appendMessage("🤖 Please click Start AI Order first.");
    return;
  }

  const input = document.getElementById("userInput");
  const value = input.value.trim();
  if (!value) return;

  appendMessage(`👤 ${value}`);
  logChat(chatId, "user", value);
  processMessage(value);
  input.value = "";
};

function processMessage(value) {
  const clean = norm(value); // lowercase, no punctuation: "Confirm." -> "confirm"

  if (step === 1) {
    order.customer_name = value.replace(/[.,!?]+$/, "").trim();
    updateChat(chatId, { customer: order.customer_name });

    updateProgress(2);
    setAgentStatus("Step 2 of 6 — phone number");
    botSay("Please tell your phone number.");
    return (step = 2);
  }

  if (step === 2) {
    // voice gives "9 8 7 6 5..." -> keep only digits when it looks like a number
    const digits = value.replace(/\D/g, "");
    order.phone_number = digits.length >= 8 ? digits : value;

    updateProgress(3);
    setAgentStatus("Step 3 of 6 — pickup or delivery");
    botSay("Pickup or Delivery?", 550, ["Pickup", "Delivery"]);
    return (step = 3);
  }

  if (step === 3) {
    if (clean.includes("pickup") || clean.includes("pick up")) {
      order.order_type = "Pickup";
      order.estimated_time = estimateTime("Pickup");

      updateProgress(5);
      setAgentStatus("Step 4 of 6 — your order");

      botSay(`Got it — pickup. Your order will be ready in ${order.estimated_time}.`).then(() => {
        botSay("What would you like to order?", 500, menuChips());
      });
      return (step = 5);
    }

    if (clean.includes("deliver")) {
      order.order_type = "Delivery";

      updateProgress(4);
      setAgentStatus("Step 4 of 6 — delivery address");
      botSay("Please tell your delivery address.");
      return (step = 4);
    }

    botSay("Please say Pickup or Delivery.", 400, ["Pickup", "Delivery"]);
    return;
  }

  if (step === 4) {
    order.delivery_address = value;
    order.estimated_time = estimateTime("Delivery", value);

    updateProgress(5);
    setAgentStatus("Step 5 of 6 — your order");

    botSay(`Thanks! Estimated delivery time to this address: ${order.estimated_time}.`).then(() => {
      botSay("What would you like to order?", 500, menuChips());
    });
    return (step = 5);
  }

  if (step === 5) {
    // longest names first so "Masala Dosa" wins over "Dosa"
    const foundItem = [...allItems()]
      .sort((a, b) => b.name.length - a.name.length)
      .find((item) => clean.includes(norm(item.name)));

    if (!foundItem) {
      botSay("Item not found in menu. Please pick one below.", 400, menuChips());
      return;
    }

    if (!foundItem.available) {
      botSay(`Sorry, ${foundItem.name} is sold out right now. Please pick another item.`, 400, menuChips());
      return;
    }

    order.quantity = parseQuantity(value, foundItem.name);
    order.ordered_items = foundItem.name;
    order.total = foundItem.price * order.quantity;

    updateProgress(6);
    setAgentStatus("Step 6 of 6 — confirm");

    botSay(
      `Order Summary
Name: ${order.customer_name}
Phone: ${order.phone_number}
Order Type: ${order.order_type}
Address: ${order.delivery_address || "N/A"}
Item: ${order.ordered_items}
Quantity: ${order.quantity}
Total: ₹${order.total}
Estimated Time: ${order.estimated_time}

Please say CONFIRM to place the order, or Cancel to start over.`,
      500,
      ["CONFIRM", "Cancel"],
      `Your order is ${order.quantity} ${order.ordered_items}. Total ${order.total} rupees. Please say confirm, or cancel.`
    );
    return (step = 6);
  }

  if (step === 6) {
    if (clean.includes("cancel")) {
      updateChat(chatId, { outcome: "Cancelled" });
      updateProgress(0);
      setAgentStatus("Order cancelled");
      step = 0;
      botSay("Order cancelled. Tap Start AI Order to begin again.").then(stopVoice);
      return;
    }

    if (!(clean.includes("confirm") || clean === "yes")) {
      botSay("Please say CONFIRM or Cancel.", 400, ["CONFIRM", "Cancel"]);
      return;
    }

    saveOrder();
  }
}

async function saveOrder() {
  setAgentStatus("Placing your order...");

  await botSay(
    "🍃 We're placing your order now. This will only take a few seconds. Please keep this window open."
  );

  // payload sent to n8n is unchanged
  const payload = {
    customer_name: order.customer_name,
    phone_number: order.phone_number,
    ordered_items: order.ordered_items,
    quantity: order.quantity,
    order_type: order.order_type,
    delivery_address: order.delivery_address,
    estimated_time: order.estimated_time,
    status: order.status
  };

  try {
    const response = await fetch(
      "https://bwtn8n.blackwinstech.com/webhook/23c087ff-018c-4cb2-9614-7dad92ee0e3f",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );

    if (response.ok) {
      addOrder({ ...order, status: "Confirmed", chatId });
      updateChat(chatId, { outcome: "Confirmed" });

      appendMessage("✅ Order Placed Successfully!");
      updateProgress(6);
      setAgentStatus("Order placed 🎉 — tap Start AI Order to order again");
      step = 0;

      await botSay(
        order.order_type === "Pickup"
          ? `Your order will be ready for pickup in ${order.estimated_time}. See you soon! 🍃`
          : `Your order is on its way! Estimated delivery time: ${order.estimated_time}. 🍃`
      );

      stopVoice();
    } else {
      appendMessage("❌ Failed to place order.");
      setAgentStatus("Something went wrong — try again");
    }
  } catch (error) {
    console.error(error);
    appendMessage("❌ Error connecting to server.");
    setAgentStatus("Connection error — try again");
  }
}

/* ---------- voice input (speech to text) ---------- */
function beginVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    appendMessage("❌ Voice is not supported in this browser. Please use Google Chrome.");
    return;
  }

  voiceOn = true;

  if (recognition) {
    recognition.onend = null;
    try { recognition.stop(); } catch (e) { /* ignore */ }
  }

  recognition = new SR();
  recognition.lang = "en-IN";
  recognition.continuous = true;
  recognition.interimResults = false;

  const micBtn = document.getElementById("micBtn");

  recognition.onstart = () => {
    if (micBtn) micBtn.classList.add("listening");
    if (step > 0) setAgentStatus("Listening...");
  };

  recognition.onresult = (event) => {
    if (botSpeaking || Date.now() < ignoreUntil) return; // ignore bot's own voice
    const transcript = event.results[event.results.length - 1][0].transcript.trim();
    if (!transcript) return;
    document.getElementById("userInput").value = transcript;
    sendMessage();
  };

  recognition.onerror = (event) => {
    console.log("Voice Error:", event.error);
    if (event.error === "not-allowed" || event.error === "service-not-allowed") {
      voiceOn = false;
      appendMessage("❌ Microphone blocked. Click the 🔒 icon in the address bar, allow Microphone, then tap 🎤.");
    } else if (event.error === "audio-capture") {
      voiceOn = false;
      appendMessage("❌ No microphone found.");
    } else if (event.error === "network") {
      appendMessage("❌ Voice needs an internet connection.");
    }
  };

  // Chrome stops listening after silence -> restart automatically
  recognition.onend = () => {
    if (micBtn) micBtn.classList.remove("listening");
    if (voiceOn && step > 0) {
      setTimeout(() => {
        try { recognition.start(); } catch (e) { /* already started */ }
      }, 300);
    }
  };

  appendMessage("🎤 Voice Assistant Started");
  try { recognition.start(); } catch (e) { console.log(e); }
}

function stopVoice() {
  voiceOn = false;
  botSpeaking = false;
  if (recognition) {
    recognition.onend = null;
    try { recognition.stop(); } catch (e) { /* ignore */ }
  }
  window.speechSynthesis && window.speechSynthesis.cancel();
  const micBtn = document.getElementById("micBtn");
  if (micBtn) micBtn.classList.remove("listening");
}

// 🎤 button: toggle voice on / off
window.startVoice = function () {
  if (step === 0) {
    appendMessage("🤖 Please click Start AI Order first.");
    return;
  }
  if (voiceOn) {
    stopVoice();
    appendMessage("🎤 Voice off — you can type your reply.");
  } else {
    beginVoice();
  }
};

/* ---------- website menu grid (comes from dashboard: new items, prices, sold out) ---------- */
const escHtml = (t) =>
  String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function renderSiteMenu() {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;
  grid.innerHTML = allItems()
    .map(
      (m) => `
      <div class="card ${m.available ? "" : "sold"}">
        <div class="card-img">
          ${m.image ? `<img src="${escHtml(m.image)}" alt="${escHtml(m.name)}" loading="lazy" onerror="this.style.visibility='hidden'">` : ""}
          ${m.available ? "" : `<span class="sold-tag">Sold out</span>`}
        </div>
        <div class="card-body">
          <h3>${escHtml(m.name)}</h3>
          <p class="price">₹${m.price}</p>
        </div>
      </div>`
    )
    .join("");
}

renderSiteMenu();
window.addEventListener("storage", renderSiteMenu); // dashboard changed in another tab
window.addEventListener("focus", renderSiteMenu);