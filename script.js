let is_hydration_needed = true;

function reset(){
    document.getElementById("result").innerHTML = "";
    document.getElementById("flour_mass").value = "";
    document.getElementById("water_or_hydration_input").value = "";
}

function _round(number, decimals){
    return Math.round(number * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

function _hydration_percentage(flour_mass, water_mass) {
    return _round(water_mass / flour_mass * 100, 1); 
}

function _flour_needed(total_mass, hydration_percentage){
    return _round(total_mass / (1 + hydration_percentage / 100), 0);
}

function _water_needed(flour_mass, hydration_pct) {
    return Math.round(flour_mass * hydration_pct / 100);
}

function flour_and_water(total_mass_id, hydration_pct_id, result_id){
    let total_mass = document.getElementById(total_mass_id).value;
    let hydration_pct = document.getElementById(hydration_pct_id).value;

    if (total_mass > 0 && total_mass != null && hydration_pct > 0 && hydration_pct != null){
        let flour_mass = _flour_needed(total_mass, hydration_pct)

        document.getElementById(result_id).innerText = "Total Flour: " + flour_mass + " g Total Water: " + (total_mass - flour_mass) + " g"
    }
}

function calculate_and_update(flour_mass_id, hydro_or_water_id){
    let result = document.getElementById("result");
    let flour_mass = document.getElementById(flour_mass_id).value;
    let hydro_or_water = document.getElementById(hydro_or_water_id).value;
    if (flour_mass != null && flour_mass > 0 && hydro_or_water != null && hydro_or_water > 0){
        if (is_hydration_needed){
            result.innerHTML = "<p>" + _hydration_percentage(flour_mass, hydro_or_water) + "%</p>";
        }
        else {
            result.innerHTML = "<p>" + _water_needed(flour_mass, hydro_or_water) + "g</p>";
        }
    }
}



function toggle_mode(toggle_button, text_change, result_label) {
    reset();
    let button = document.getElementById(toggle_button);
    let text = document.getElementById(text_change);
    let result_lbl = document.getElementById(result_label);
    if (is_hydration_needed) { //if changing to water-needed calc
        button.innerText = "Get Hydration Needed";
        text.innerText = "Hydration Percentage";
        result_lbl.innerText = "Water Mass Needed: ";
    }
    else { //if changing to hydration-needed calc
        button.innerText = "Get Water Needed";
        text.innerText = "Water Mass (g)";
        result_lbl.innerText = "Hydration Percentage: ";
    }
    is_hydration_needed = !is_hydration_needed;
}

//debug tool
function clearLocalStorage() {localStorage.clear();}