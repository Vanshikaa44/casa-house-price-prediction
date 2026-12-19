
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

    var url = "/predict_home_price";

    $.post(url, {
        total_sqft: parseFloat(sqft.value),
        bhk: bhk,
        bath: bathrooms,
        location: location.value
    }, function(data, status) {
        estPrice.innerHTML =
            "<h2>₹ " + data.estimated_price.toFixed(2) + " Lakhs</h2>";
        console.log(status);
    }).fail(function(xhr) {
        alert("Unable to estimate price. Please try again.");
        console.error(xhr.responseText);
    });
}

function onPageLoad() {
    console.log("Document loaded");

    var url = "/get_location_names";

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
    }).fail(function(xhr) {
        console.error("Unable to load locations:", xhr.responseText);
    });
}

window.onload = onPageLoad;
