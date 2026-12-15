/* eslint-disable no-console */
"use strict";

// Imports
const units = require("./units.json");
const options = require("./options.json");
const args = require('yargs').argv;
const fs = require("node:fs");

// Evaluate Command Line Arguments
let army = args.army;
const language = args.language;
const write = args.write || false;
const debug = args.debug || false;

// Error handlong for missing inputs
if(undefined === army) {
    console.error(`Must define proper army`);
    process.exit(-1);
}

if(undefined === language || language.length != 2) {
    console.error(`Must define proper language`);
    process.exit(-1);
}

// Shortcut for "all"
if(army.toLowerCase() === "all") {
    army = "BH,DE,DH,DL,EoS,HE,ID,OK,OnG,SA,UD,VC,VS,WDG";
} 

const armies = army.split(`,`);

for(let a of armies) {
    if(debug) console.log(`Now doing army ${a}`);
    // Error handlong for missing inputs
    if(undefined === a || undefined === units[a]) {
        console.error(`Must define proper army`);
        process.exit(-1);
    }
    const armyLowerCase = a.toLowerCase();
    const translationFileArmy = require(`./translation/books/armies/${armyLowerCase}/${language}/loc.json`);
    const translationFileSeasonPack = require(`./translation/books/seasonPacks/seasonPack2/${language}/loc.json`);
    const translationFileShared = require(`./translation/books/shared/${language}/loc.json`);
    const translationFileOptions = require(`./translation/books/armies/${armyLowerCase}/${language}/loc.json`);


    // Iterate over the units
    for(let unit of units[a]) {
        if(debug) console.log(`--- Checking Unit ${unit.id}`);
        let translatedNameArmy = stripLatex(translationFileArmy[unit.id]);
        let translatedNameSeasonPack = stripLatex(translationFileSeasonPack[unit.id]);
        let translatedNameShared = stripLatex(translationFileShared[unit.id]);
        let translatedName = translatedNameArmy || translatedNameSeasonPack || translatedNameShared;


        if(undefined === translatedName) {
            console.error(`Could not find a translation in ${language} for ${unit.id}`);
            continue;
        }
        if(!unit.names.includes(translatedName)) {
            if(debug) console.log(`Pushing new translation for ${unit.id}: ${translatedName}`);
            unit.names.push(translatedName);

        }
    }

    // Iterate over the options
    for(let option of options) {
        if(debug) console.log(`--- Checking Option ${option.id}`);
        let translatedNameOption = stripLatex(translationFileArmy[option.id]);
        let translatedNameSeasonPack = stripLatex(translationFileSeasonPack[option.id]);
        let translatedNameShared = stripLatex(translationFileShared[option.id]);
        let translatedName = translatedNameOption || translatedNameSeasonPack || translatedNameShared;


        if(undefined === translatedName) {
            // console.error(`Could not find a translation in ${language} for ${option.id}`);
            continue;
        }
        if(!option.names.includes(translatedName)) {
            if(debug) console.log(`Pushing new translation for ${option.id}: ${translatedName}`);
            option.names.push(translatedName);

        }
    }



    // Store the file
    if(write) {
        fs.writeFileSync(`./units.json`, JSON.stringify(units, null, 4));
        fs.writeFileSync(`./options.json`, JSON.stringify(options, null, 4));
    }
    // No writing, just showing
    else {
        console.log(JSON.stringify(units, null, 4));
        console.log(JSON.stringify(options, null, 4));
    }
}


function stripLatex(input) {
    if(undefined === input) {
        return undefined;
    }
    return input
        // Keep common escaped characters as literal text
        .replace(/\\([%$&_#{}])/g, "$1")
        // Remove command names, but leave their arguments' contents
        .replace(/\\[a-zA-Z]+[*]?/g, "")
        // Remove math delimiters and grouping braces
        .replace(/\\[()[\]]|[{}]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

