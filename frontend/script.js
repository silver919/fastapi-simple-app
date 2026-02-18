async function addNumbers() {
    const a = document.getElementById("a").value;
    const b = document.getElementById("b").value;

    const response = await fetch(`http://127.0.0.1:8000/add?a=${a}&b=${b}`);
    const data = await response.json();

    document.getElementById("result").innerText = "Result: " + data.result;
}