 // Navigation function
        function showSection(sectionId) {
            document.getElementById('part1').style.display = 'none';
            document.getElementById('part2').style.display = 'none';
            document.getElementById('part3').style.display = 'none';
            document.getElementById('part4').style.display = 'none';
        
            document.getElementById(sectionId).style.display = 'block';
        }

        console.log("Name: Tamerlan Aitzhanov, Group: IT2408");
        
        function showAlert() {
            alert("Hello World!");
        }
        
        function demoVariables() {
            let myString = "Hello";
            let myNumber = 42;
            let myBoolean = true;
            

            let sum = myNumber + 8;
            let product = myNumber * 2;
            let division = myNumber / 3;
            
            let greeting = myString + " World!";
            let combined = myString + " The answer is " + myNumber;
            
            console.log("String:", myString);
            console.log("Number:", myNumber);
            console.log("Boolean:", myBoolean);
            console.log("Sum:", sum);
            console.log("Product:", product);
            console.log("Division:", division);
            console.log("Greeting:", greeting);
            console.log("Combined:", combined);
            
            alert("Check the console for variable and operator examples!");
        }

        function changeText() {
            document.getElementById("changeable-text").textContent = 
                "The text has been changed successfully!";
        }
        

        function changeBackground() {
            const container = document.getElementById("style-container");
            const colors = ["#f0f8ff", "#fff0f5", "#f0fff0", "#fff8dc"];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            container.style.backgroundColor = randomColor;
        }
        
        function changeFontSize() {
            const container = document.getElementById("style-container");
            const sizes = ["16px", "18px", "20px", "22px"];
            const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
            container.style.fontSize = randomSize;
        }
        
        let itemCount = 3;
        
        function addItem() {
            const list = document.getElementById("item-list");
            const newItem = document.createElement("li");
            newItem.textContent = `New Item ${itemCount}`;
            list.appendChild(newItem);
            itemCount++;
        }
        
        function removeItem() {
            const list = document.getElementById("item-list");
            if (list.children.length > 0) {
                list.removeChild(list.lastChild);
            }
        }

      
        function changeBoxColor(state) {
            const box = document.getElementById("color-box");
            if (state === 'over') {
                box.style.backgroundColor = "#a0d2eb";
                box.textContent = "Mouse is over!";
            } else {
                box.style.backgroundColor = "#f0f0f0";
                box.textContent = "Hover over me!";
            }
        }
        
        // Task 6: Keyboard Events
        document.getElementById("keyboard-input").addEventListener("keyup", function() {
            document.getElementById("display-value").textContent = this.value;
        });
        
        // Task 7: Form Validation
        document.getElementById("validation-form").addEventListener("submit", function(event) {
            event.preventDefault(); // Prevent form submission
            
            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;
            const errorElement = document.getElementById("form-error");
            
            // Reset error message
            errorElement.textContent = "";
            
            // Validate fields
            if (name === "" || email === "" || password === "") {
                errorElement.textContent = "All fields are required!";
                return false;
            }
            
            // Simple email validation
            if (!email.includes("@")) {
                errorElement.textContent = "Please enter a valid email address!";
                return false;
            }
            
            // If all validations pass
            alert("Form submitted successfully!");
            this.reset();
            return true;
        });

        // To-Do List
        let tasks = [];
        
        function addTask() {
            const taskInput = document.getElementById("task-input");
            const taskText = taskInput.value.trim();
            
            if (taskText === "") {
                alert("Please enter a task!");
                return;
            }
            
            // Add task to array
            tasks.push({
                id: Date.now(),
                text: taskText,
                completed: false
            });
            
            renderTasks();
            

            taskInput.value = "";
        }
        
        function deleteTask(id) {
            tasks = tasks.filter(task => task.id !== id);
            renderTasks();
        }
        
        function toggleTask(id) {
            tasks = tasks.map(task => {
                if (task.id === id) {
                    return { ...task, completed: !task.completed };
                }
                return task;
            });
            renderTasks();
        }
        
        function renderTasks() {
            const taskList = document.getElementById("task-list");
            taskList.innerHTML = "";
            
            tasks.forEach(task => {
                const li = document.createElement("li");
                li.className = "task-item";
                
                const taskSpan = document.createElement("span");
                taskSpan.textContent = task.text;
                if (task.completed) {
                    taskSpan.className = "completed";
                }
                
                taskSpan.onclick = () => toggleTask(task.id);
                
                const actionsDiv = document.createElement("div");
                actionsDiv.className = "task-actions";
                
                const deleteButton = document.createElement("button");
                deleteButton.textContent = "Delete";
                deleteButton.onclick = () => deleteTask(task.id);
                
                actionsDiv.appendChild(deleteButton);
                
                li.appendChild(taskSpan);
                li.appendChild(actionsDiv);
                
                taskList.appendChild(li);
            });
        }