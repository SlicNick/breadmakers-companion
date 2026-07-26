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

function _mass_needed_from_whole(whole, pct) {
    return Math.round(whole * pct / 100);
}

function _get_added_flour(total_flour, starter_pct, starter_hydration_pct){
    return total_flour - _flour_needed(total_flour * starter_pct / 100, starter_hydration_pct);
}

function _get_added_water(total_flour, hydration_pct, starter_pct, starter_hydration_pct){
    let total_water = _mass_needed_from_whole(total_flour, hydration_pct);
    let starter = _mass_needed_from_whole(total_flour, starter_pct);
    let starter_water = starter - _flour_needed(starter, starter_hydration_pct);

    return total_water - starter_water;
}

function calculate_and_display_dough(total_flour_id, hydration_pct_id, starter_pct_id, starter_hydration_pct_id, result_id){
    let total_flour = document.getElementById(total_flour_id).value;
    let hydration_pct = document.getElementById(hydration_pct_id).value;
    let starter_pct = document.getElementById(starter_pct_id).value;
    let starter_hydration_pct = document.getElementById(starter_hydration_pct_id).value;

    if (total_flour != null && hydration_pct != null && starter_pct != null && starter_hydration_pct != null && total_flour > 0 && hydration_pct > 0 && starter_pct > 0 && starter_hydration_pct > 0) {
        document.getElementById(result_id).innerHTML = "<p>Flour to Add: " + _get_added_flour(total_flour, starter_pct, starter_hydration_pct) +
        " g Water to Add: " + _get_added_water(total_flour, hydration_pct, starter_pct, starter_hydration_pct) + " g Starter to Add:" + _mass_needed_from_whole(total_flour, starter_pct) + " g </p>";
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
            result.innerHTML = "<p>" + _mass_needed_from_whole(flour_mass, hydro_or_water) + "g</p>";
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