
    let arr = [];

    function list() {
      let list = document.getElementById("list");
      list.innerHTML = ""; 
      arr.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
          <h3>${item}</h3>
          <button style="border:1px solid black;" onclick="del(${index})">Delete</button>
        `;
        li.style.border = "1px solid black";
        li.style.width = "300px";
        li.style.margin = "10px";
        li.style.padding = "5px";
        li.style.listStyle = "none";
        list.appendChild(li);
      });
    }

    function addbtn() {
      let input = document.getElementById("input").value;
      if (input === "") {
        alert("Please enter in input");
      }
      arr.unshift(input);
      document.getElementById("input").value = "";
      list();
    }

    function del(index) {
      arr.splice(index, 1);
      list();
    }
  
