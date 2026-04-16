function getApi() {
    var xhttp = new XMLHttpRequest();

    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {

            var data = JSON.parse(this.responseText);

            var mytext = "";

            for (var i = 0; i < data.length; i++) {
                var cartona = `      
                    <div class="col-md-4">
                        <img src="${data[i].url}">
                        <h2>${data[i].title}</h2>
                        <h5>${data[i].id}</h5>
                    </div>
                `;

                mytext += cartona;
            }

            document.querySelector(".test").innerHTML = mytext;
        }
    };

    xhttp.open("GET", "https://jsonplaceholder.typicode.com/photos", true);
    xhttp.send();
}

getApi();