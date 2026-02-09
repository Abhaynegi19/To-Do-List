const container = document.getElementById("container");

// left card
const divleft = document.createElement("div");
const Title = document.createElement("input");
const des = document.createElement("textarea");
const buttonleft = document.createElement("button");

// right card
const divright = document.createElement("div");

// classes
divleft.classList.add("divleft");
Title.classList.add("title");
des.classList.add("des");
buttonleft.classList.add("buttonleft");
divright.classList.add("divright");

// attributes
Title.type = "text";
Title.placeholder = "Title";
des.placeholder = "Description";

// text
buttonleft.innerText = "Add Task";

// append
divleft.append(Title, des, buttonleft);
container.append(divleft, divright);

function addlist() {
    if (!Title.value || !des.value) return;

    const res = document.createElement("div");
    res.classList.add("res");

    const titleright = document.createElement("p");
    const desright = document.createElement("p");
    const buttonright = document.createElement("button");

    titleright.innerText = Title.value;
    desright.innerText = des.value;
    buttonright.innerText = "Remove";
    buttonright.classList.add("buttonright");

    buttonright.addEventListener("click", () => {
        res.remove();
    });

    res.append(titleright, desright, buttonright);
    divright.appendChild(res);
}

buttonleft.addEventListener("click", () => {
    addlist();
    Title.value = "";
    des.value = "";
});
