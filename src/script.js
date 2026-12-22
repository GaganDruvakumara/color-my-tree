const firebaseConfig = {
  apiKey: "AIzaSyBSy4jcZsTQrdfnwAhuTNtBHef8xY-frTs",
  authDomain: "colormytree.firebaseapp.com",
  databaseURL: "https://colormytree-default-rtdb.firebaseio.com",
  projectId: "colormytree",
  storageBucket: "colormytree.firebasestorage.app",
  messagingSenderId: "811371109863",
  appId: "1:811371109863:web:6c685510084d633dcdb142",
  measurementId: "G-K4DVL1Y59V"
};
//exposed secrets but pls don't hack me
//pretty please :3

firebase.initializeApp(firebaseConfig);
const db = firebase.database().ref("gifts");




const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");
 
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

function showGift(gift) {
    const img = document.createElement("img");
    img.src = gift.picture;
    img.className = "gift";
    img.style.left = gift.x + "%";
    img.style.top = gift.y + "%";
    
    img.addEventListener("click", function() {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });
    tree.appendChild(img);

    giftCount++;
    count.textContent = "Gifts: " + giftCount;
}

db.on("child_added", function(snapshot) {
    showGift(snapshot.val());
});

hangButton.addEventListener("click", function() {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);


tree.addEventListener("click", function(event) {
    if (!placing) return;
    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);
 
    stopPlacing();
    writeBox.showModal();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;
 
    db.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });
 
    messageInput.value = "";
    writeBox.close();
});

formCancel.addEventListener("click", function () {
    writeBox.close();
});
 
closeButton.addEventListener("click", function () {
    readBox.close();
});