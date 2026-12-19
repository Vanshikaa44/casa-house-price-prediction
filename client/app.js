
function getBathValue() {
    var uiBathrooms = document.getElementsByName("uiBathrooms");

    for (var i = 0; i < uiBathrooms.length; i++) {
        if (uiBathrooms[i].checked) {
            return parseInt(uiBathrooms[i].value);
        }
    }
    return -1;
}

function getBHKValue() {
    var uiBHK = document.getElementsByName("uiBHK");

    for (var i = 0; i < uiBHK.length; i++) {
        if (uiBHK[i].checked) {
            return parseInt(uiBHK[i].value);
        }
    }
    return -1;
}

function onClickedEstimatePrice() {
    var sqft = document.getElementById("uiSqft");
    var bhk = getBHKValue();
    var bathrooms = getBathValue();
    var location = document.getElementById("uiLocations");
    var estPrice = document.getElementById("uiEstimatedPrice");

    if (!sqft.value || bhk === -1 || bathrooms === -1 || !location.value) {
        alert("Please fill all property details.");
        return;
    }

    var url = "http://127.0.0.1:5000/predict_home_price";

    $.post(url, {
        total_sqft: parseFloat(sqft.value),
        bhk: bhk,
        bath: bathrooms,
        location: location.value
    }, function(data, status) {
        estPrice.innerHTML =
            "<h2>₹ " + data.estimated_price.toFixed(2) + " Lakhs</h2>";
        console.log(status);
    });
}

function onPageLoad() {
    console.log("Document loaded");

    var url = "http://127.0.0.1:5000/get_location_names";

    $.get(url, function(data, status) {
        if (data) {
            var locations = data.locations;
            var uiLocations = $("#uiLocations");

            uiLocations.empty();
            uiLocations.append(
                '<option value="" disabled selected>Select a location</option>'
            );

            for (var i in locations) {
                var opt = new Option(locations[i], locations[i]);
                uiLocations.append(opt);
            }
        }
    });
}

window.onload = onPageLoad;
