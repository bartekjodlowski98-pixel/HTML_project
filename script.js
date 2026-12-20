        function removeMovie() {
            var checkedBoxes = document.querySelectorAll("#movieList input[type='checkbox']:checked");
            for (var i = 0 ; i < checkedBoxes.length; i++) {
                checkedBoxes[i].parentNode.remove();
            }
        }
        function addMovie() {
            var movieYear = document.getElementsByName("year")[0].value;
            var movieTitle = document.getElementsByName("title")[0].value;
            var movieActors = document.getElementsByName("actors")[0].value;

            if (movieTitle === "" || movieYear === "" || movieActors === "") {
                alert("Please fill in all fields.");
                return;
            }

            var li = document.createElement("li");
            li.innerHTML = "<input type='checkbox'> " + movieYear + " - " + movieTitle + " - " + movieActors;
            document.getElementById("movieList").appendChild(li);

            console.log("addMovie: " + movieYear + ", " + movieTitle + ", " + movieActors);
                alert("addMovie: " + movieYear + ", " + movieTitle + ", " + movieActors);
        }