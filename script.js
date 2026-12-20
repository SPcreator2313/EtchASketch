const mainContainer = document.querySelector("#mainContainerSec");
const enterGridBtn = document.createElement("button");

enterGridBtn.textContent = `Enter Grid`;
enterGridBtn.id = "gridBtn";

mainContainer.before(enterGridBtn);

let userEnterGrid = "";

enterGridBtn.addEventListener("click", () => {
    userEnterGrid = Number(prompt(`Enter the Grid Size You Want`, ``))

    if (userEnterGrid >= 100) {
        alert(`Error, Unable to generate 100 or more than 100 grids now`);
        return;

    } else {
        createGridSize(userEnterGrid);

    }

})

function createGridSize(size) {
    mainContainer.innerHTML = "";
    for (let i = 0; i < size * size; i++) {
        const gridCell = document.createElement("div");
        gridCell.classList.add("grid-cell");
        gridCell.addEventListener("mouseenter", hoverStyle);
        gridCell.addEventListener("mouseleave", hoverStyle);
        mainContainer.appendChild(gridCell);

        gridCell.style.width = `${480 / userEnterGrid}px`;
        gridCell.style.height = `${480 / userEnterGrid}px`;

    }

}

createGridSize(16);

/* If you want to adjust the container size based on on the grid cells so can always get the proper square

function createGridSize(size) {
    mainContainer.innerHTML = "";
    mainContainer.style.width = `${userEnterGrid*30}px`; //  mainContainer.style.width = userEnterGrid*30 + "px";
    mainContainer.style.height = `${userEnterGrid*30}px`;
    mainContainer.style.border = "4px solid red";
    for (let i = 0; i < size * size; i++) {
        const gridCell = document.createElement("div");
        gridCell.classList.add("grid-cell");
        gridCell.addEventListener("mouseenter", hoverStyle);
        gridCell.addEventListener("mouseleave", hoverStyle);
        mainContainer.appendChild(gridCell);

    }

}

*/


function hoverStyle(hover) {

    if (hover.type === "mouseenter") {
        const celColor = hover.currentTarget;

        if (!celColor.style.backgroundColor) {
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);
            celColor.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            // it will not work hover.currentTarget.style.backgroundColor = "rgb(255,250,60)";
        }
        const currentOpacity = Number(celColor.style.opacity) || 0;

        if (currentOpacity < 1) {
            celColor.style.opacity = Math.min(1, currentOpacity + 0.1);
        }
    }

    /*
    if (hover.type === "mouseleave") {
        hover.currentTarget.style.backgroundColor = "";
    }
        */
}