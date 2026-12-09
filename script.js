const form = document.querySelector(".form");
const orderList = [];
const message = document.querySelector(".message");
const heading = document.querySelector(".heading");

function onFormSubmit(event) {
	event.preventDefault();
	const data = new FormData(event.target);
	const dataObject = Object.fromEntries(data.entries());
	dataObject.toppings = data.getAll("toppings");
	orderList.push(dataObject);
	console.log(orderList);
	form.reset();
	heading.style.display = "none";
	form.style.display = "none";
	message.style.display = "inline-block";
}
form.addEventListener("submit", onFormSubmit);
