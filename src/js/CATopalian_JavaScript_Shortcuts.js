// shortcuts.js

function ge(whichId)
{
    let result = document.getElementById(whichId);
    return result;
}

function ce(whichType)
{
    let result = document.createElement(whichType);
    return result;
}

function ba(whichElement)
{
    document.body.append(whichElement);
}

function ha(whichElement)
{
    document.head.append(whichElement);
}

/*
function cl(whichMessage)
{
    let result = console.log(whichMessage);
    return result;
}
*/

let cl = console.log.bind(console);

function ct(whichText)
{
    let result = document.createTextNode(whichText);
    return result;
}

function gr(whichId)
{
    let result =  ge(whichId).getBoundingClientRect();
    return result;
}

function qs(whichTypeOrClass)
{
    let result = document.querySelector(whichTypeOrClass);
    return result;
}

function qsa(whichTypeOrClass)
{
    let result = document.querySelectorAll(whichTypeOrClass);

    return result;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

