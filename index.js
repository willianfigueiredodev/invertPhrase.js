function phraseInvert(str){
    let phrase = "";
    let phraseS = [];

    for (let i = 0; i < str.length; i++) {
        if (str[i] !== " "){
            phrase += str[i];
        }else{
            phraseS.push(phrase);
            phrase = "";
        }
    }
    
    phraseS.push(phrase);

    let invert = "";
    for (let i = phraseS.length - 1; i >= 0; i--){
        invert += phraseS[i];
        if (i > 0) invert += " ";
    }

    return invert
}

console.log(phraseInvert("Willian é muito bom"));