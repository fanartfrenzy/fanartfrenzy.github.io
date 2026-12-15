// Configuration
const IMAGE_SIZE = 500;
const MARGIN = 50;
const GRID_COLS = 5;
const GRID_ROWS = 5;
const GRID_LINE_WIDTH = 5;

// Calculate grid dimensions
const available_space = IMAGE_SIZE - MARGIN * 2; // 400px
const cell_size_px =
    (available_space - GRID_LINE_WIDTH * (GRID_COLS + 1)) / GRID_COLS;
const grid_start_x = MARGIN;
const grid_start_y = MARGIN;
const img = new Image();
const generated_prompts = new Set(); 

var prompts;  // cant be const
const prompt_categories = {
            // art
            "prompt1": {
                "label": "Art Content", 
                "lookup_label" : "art content",
                "cat" : "art", 
                "amount" : 0
            }, 
            "prompt2": {
                "label": "Art Type", 
                "lookup_label" : "art type",
                "cat" : "art",
                "amount" : 0
            }, 
            "prompt3": {
                "label": "Fic Stats", 
                "lookup_label" : "fic stats (art)",
                "cat" : "art",
                "amount" : 0
            }, 
            "prompt4": {
                "label": "Personal Experience", 
                "lookup_label" : "personal experience (art)",
                "cat" : "art",
                "amount" : 0
            }, 
            "prompt5": {
                "label": "Fic Category", 
                "lookup_label" : "fic category (art)",
                "cat" : "art",
                "amount" : 0
            }, 
            "prompt6": {
                "label": "Fic Tags", 
                "lookup_label" : "fic tags (art)",
                "cat" : "art",
                "amount" : 0
            }, 
            "prompt7": {
                "label": "Wildcard", 
                "lookup_label" : "wildcard (art)",
                "cat" : "art",
                "amount" : 0
            }, 
            // comment 
            "prompt8": {
                "label": "Fic Stats", 
                "lookup_label" : "fic stats (comment)",
                "cat" : "comment",
                "amount" : 0
            }, 
            "prompt9": {
                "label": "Personal Experience", 
                "lookup_label" : "personal experience (comment)",
                "cat" : "comment",
                "amount" : 0
            }, 
            "prompt10": {
                "label": "Comment Content", 
                "lookup_label" : "comment content",
                "cat" : "comment",
                "amount" : 0
            }, 
            "prompt11": {
                "label": "Fic Category", 
                "lookup_label" : "fic category (comment)",
                "cat" : "comment",
                "amount" : 0
            }, 
            "prompt12": {
                "label": "Fic Tags", 
                "lookup_label" : "fic tags (comment)",
                "cat" : "comment",
                "amount" : 0
            }, 
            "prompt13": {
                "label": "Wildcard", 
                "lookup_label" : "wildcard (comment)",
                "cat" : "comment",
                "amount" : 0
            }, 
        };

function generatePrompts(keys) {
    var category_index_key = 0; 
    for (let bingo_square = 0; bingo_square < 24; bingo_square++) {
        let prompt_key = keys[category_index_key]; 
        while (prompt_categories[prompt_key]["amount"] == 0) {
            category_index_key++; 
            prompt_key = keys[category_index_key]; 
        }

        let category = (prompt_categories[prompt_key]["lookup_label"]); 
        prompt_categories[prompt_key]["amount"]--;
        
        let p; 
        while (!p || generated_prompts.has(p)) {
            let category_options = prompts[category]; 
            let random_index = Math.floor(Math.random() * category_options.length); 
            p = category_options[random_index];
            console.log(p); 
        }
        generated_prompts.add(p); 
    }
    console.log(generated_prompts); 

}

function getPrompt() {
    let random_prompt_index = Math.floor(Math.random() * (generated_prompts.size -1)); 
    console.log(random_prompt_index); 
    
    let new_prompt = Array.from(generated_prompts)[random_prompt_index]; 
    generated_prompts.delete(new_prompt); 
    return new_prompt; 
    // let prompt_key = keys[category_index_key]; 
    // while (prompt_categories[prompt_key]["amount"] == 0) {
    //     category_index_key++; 
    //     prompt_key = keys[category_index_key]; 
    // }

    // let category = (prompt_categories[prompt_key]["label"]); 
    // prompt_categories[prompt_key]["amount"]--;
    // console.log(category); 
    
    // let p; 
    // while (!p) {
    //     let category_options = prompts[category]; 
    //     let random_index = Math.floor(Math.random() * category_options.length); 
    //     p = category_options[random_index];
    // }
    // return p;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + " ";
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        if (testWidth > maxWidth && i > 0) {
            ctx.fillText(line, x, y);
            line = words[i] + " ";
            y += lineHeight;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line, x, y);
}

function squareCountCorrect() {
    var total = 0;
    for (var i = 1; i < 7; i++) {
        total += Number(document.getElementById("bcat" + i).value);
    }
    // console.log(total); 
    if (total == 24) {
        return true;
    }
    return false;
}

function getCategories() {
    
    let artIds = Array.from(
        document.querySelectorAll("#bingogenerator_art input[type='checkbox']:checked")
    ).map(checkbox => checkbox.id);
    let commentIds = Array.from(
        document.querySelectorAll("#bingogenerator_comment input[type='checkbox']:checked")
    ).map(checkbox => checkbox.id);
    
    let checkedIds = commentIds.concat(artIds);

    console.log(checkedIds); 
    let categories = checkedIds
        .map(id => prompt_categories[id]?.label)
        .filter(label => label !== undefined);

    return [checkedIds, categories]; 
}

function getDistribution(cs) {
    // if amount of categories selected less than total amount of categories
    let category_amount = cs.length; 
    let mod = 24 % category_amount;
    let a = Math.floor(24 / category_amount);
    if (mod > 0) {
        let modifier = mod;
        let amod = 1; 
        for (let p = 0; p < category_amount; p++) {
            if (modifier > 0) {
                modifier--; 
                amod = 1; 
            } else {
                amod = 0; 
            }
            prompt_categories[cs[p]]["amount"] = a + amod;
            console.log(prompt_categories[cs[p]]["amount"]);
        }            
    } else {
        for (let j = 0; j < category_amount; j++) {
            prompt_categories[cs[j]]["amount"] = a;
        }
    }
    console.log(prompt_categories);
    console.log("distributed"); 
}

async function loadCsvColumns() {
    const response = await fetch("scripts/prompts2027forcsv.csv");
    if (!response.ok) throw new Error(`Could not load CSV: ${response.status}`);

    const lines = (await response.text()).trim().split(/\r?\n/);
    const headers = lines[0].split(";");
    const columns = Object.fromEntries(headers.map(header => [header, []]));

    for (const line of lines.slice(1)) {
        const values = line.split(";");
        headers.forEach((header, i) => {
            const value = values[i] ?? "";
            if (value.trim() !== "") {
                columns[header].push(value);
            }
        });
    }
    prompts = columns;
    console.log(prompts);
}

function fillBingo() {
    // Check if sliders are correct
    //   if (squareCountCorrect() == false) {
    //     window.alert("You must have a total of 24 squares!");
    //     return; 
    //   } 

    let [keys, categories] = getCategories(); 
    getDistribution(keys);
    // set up canvas
    const canvas = document.getElementsByClassName("myCanvas").namedItem('myCanvas');
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    img.src = $('#background_bingo').val();
    // img.src = "scripts/bimg/blank_bingo.png";
    ctx.font = "9px Permanent Marker";
    ctx.textAlign = "center";
    img.onload = function () {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        loadCsvColumns()
            .then(prompts => {
                generatePrompts(keys); 
                // Fill text
                for (let row = 0; row < GRID_ROWS; row++) {
                    for (let col = 0; col < GRID_COLS; col++) {
                        // Calculate top left
                        let cell_left =
                            grid_start_x +
                            col * (cell_size_px + GRID_LINE_WIDTH) +
                            GRID_LINE_WIDTH +
                            39;
                        let cell_top =
                            grid_start_y +
                            row * (cell_size_px + GRID_LINE_WIDTH) +
                            GRID_LINE_WIDTH +
                            10;

                        // Middle square empty
                        if (row == 2 && col == 2) {
                            continue;
                        }


                        let text = getPrompt();
                        wrapText(ctx, text, cell_left, cell_top, cell_size_px, 10);
                    }
                }
            })
            .catch(console.error);
    };
    category_index_key = 0; 
}
