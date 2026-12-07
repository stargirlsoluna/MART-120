// field
var started = false;
var cluesFound = 0;


// photo
var photoX = 150;
var photoY = 160;
var photoFound = false;


// tape
var tapeX = 610;
var tapeY = 350;
var tapeFound = false;


// entry
var entryX = 390;
var entryY = 230;
var entryFound = false;


// tall figure
var figureX = 255;
var figureY = 155;

var figureSeen = false;
var figureGone = false;

var figureTimer = 0;


// return event
var returning = false;
var returnTimer = 0;



function setup()
{
    var canvas = createCanvas(800,500);

    canvas.parent("gameCanvas");

    loadFoundClues();


    if(cluesFound == 3)
    {
        returning = true;
    }


    updateArchiveLink();
}



function draw()
{
    background(7,7,10);


    if(started == false)
    {
        startScreen();
    }

    else if(returning == true)
    {
        returnField();
    }

    else
    {
        drawField();

        checkFigure();

        drawFigure();

        drawTrees();

        flashlight();

        showClues();

        showCounter();

        showFieldMessages();
    }
}



// start
function startScreen()
{
    fill(90);

    textAlign(CENTER);

    textSize(11);


    text(
        "FIELD DATA RECOVERED",
        width / 2,
        190
    );


    fill(170);

    textSize(22);


    text(
        "FIELD_17",
        width / 2,
        225
    );


    fill(75);

    textSize(11);


    if(returning == false)
    {
        text(
            "RENDER INCOMPLETE",
            width / 2,
            255
        );
    }

    else
    {
        text(
            "RENDER STATUS UNKNOWN",
            width / 2,
            255
        );
    }


    fill(95);

    textSize(12);


    text(
        "[ click ]",
        width / 2,
        295
    );
}



// normal field
function drawField()
{
    background(9,9,13);


    fill(15,15,20);

    noStroke();


    rect(
        0,
        330,
        width,
        170
    );


    stroke(32);

    strokeWeight(1);


    line(
        0,
        330,
        width,
        330
    );


    noStroke();


    fill(50);

    textAlign(LEFT);

    textSize(10);


    text(
        "SECTOR 17",
        18,
        22
    );


    text(
        "SOURCE: [REDACTED]",
        18,
        37
    );


    fill(45);

    textAlign(RIGHT);


    text(
        "FRAME LOSS: 34%",
        width - 18,
        22
    );
}



// trees
function drawTrees()
{
    fill(11,11,15);

    noStroke();


    triangle(
        45,330,
        110,85,
        175,330
    );


    triangle(
        145,330,
        215,55,
        285,330
    );


    triangle(
        225,330,
        280,120,
        335,330
    );


    triangle(
        490,330,
        555,95,
        620,330
    );


    triangle(
        565,330,
        635,60,
        705,330
    );


    triangle(
        655,330,
        725,105,
        795,330
    );
}



// original tall figure
function checkFigure()
{
    var figureDistance =
        dist(
            mouseX,
            mouseY,
            figureX,
            figureY
        );


    if(
        figureDistance < 115 &&
        figureSeen == false &&
        figureGone == false
    )
    {
        figureSeen = true;
    }


    if(figureSeen == true)
    {
        figureTimer++;
    }


    if(figureTimer > 55)
    {
        figureGone = true;

        figureSeen = false;
    }
}



function drawFigure()
{
    if(
        figureSeen == true &&
        figureGone == false
    )
    {
        noStroke();

        fill(2,2,3);


        // head
        ellipse(
            figureX,
            figureY - 57,
            17,
            22
        );


        // body
        rect(
            figureX - 6,
            figureY - 47,
            12,
            92
        );


        // shoulders
        triangle(
            figureX - 6,
            figureY - 35,
            figureX - 22,
            figureY - 15,
            figureX + 6,
            figureY - 8
        );


        triangle(
            figureX + 6,
            figureY - 35,
            figureX + 22,
            figureY - 15,
            figureX - 6,
            figureY - 8
        );


        stroke(2,2,3);

        strokeWeight(5);


        // arms
        line(
            figureX - 8,
            figureY - 20,
            figureX - 22,
            figureY + 48
        );


        line(
            figureX + 8,
            figureY - 20,
            figureX + 22,
            figureY + 48
        );


        // legs
        line(
            figureX - 3,
            figureY + 35,
            figureX - 8,
            325
        );


        line(
            figureX + 3,
            figureY + 35,
            figureX + 8,
            325
        );


        noStroke();
    }
}



// flashlight
function flashlight()
{
    noFill();

    stroke(62);

    strokeWeight(1);


    circle(
        mouseX,
        mouseY,
        180
    );


    stroke(30);


    circle(
        mouseX,
        mouseY,
        170
    );


    noStroke();
}



// clues
function showClues()
{
    var photoDistance =
        dist(
            mouseX,
            mouseY,
            photoX,
            photoY
        );


    var tapeDistance =
        dist(
            mouseX,
            mouseY,
            tapeX,
            tapeY
        );


    var entryDistance =
        dist(
            mouseX,
            mouseY,
            entryX,
            entryY
        );



    if(
        photoDistance < 90 &&
        photoFound == false
    )
    {
        fill(120);

        rect(
            photoX - 30,
            photoY - 20,
            60,
            40
        );


        fill(20);

        textAlign(CENTER);

        textSize(8);


        text(
            "1010",
            photoX,
            photoY + 3
        );
    }



    if(
        tapeDistance < 90 &&
        tapeFound == false
    )
    {
        fill(95);

        rect(
            tapeX - 34,
            tapeY - 15,
            68,
            30
        );


        fill(15);

        textAlign(CENTER);

        textSize(7);


        text(
            "733-843",
            tapeX,
            tapeY + 2
        );
    }



    if(
        entryDistance < 90 &&
        entryFound == false
    )
    {
        fill(125);

        rect(
            entryX - 25,
            entryY - 30,
            50,
            60
        );


        stroke(65);

        strokeWeight(1);


        line(
            entryX - 15,
            entryY - 12,
            entryX + 14,
            entryY - 12
        );


        line(
            entryX - 15,
            entryY - 4,
            entryX + 9,
            entryY - 4
        );


        line(
            entryX - 15,
            entryY + 4,
            entryX + 15,
            entryY + 4
        );


        noStroke();
    }
}



// counter
function showCounter()
{
    fill(65);

    textAlign(RIGHT);

    textSize(10);


    text(
        "RECOVERED " +
        cluesFound +
        "/3",
        width - 18,
        38
    );
}



// messages
function showFieldMessages()
{
    if(figureSeen == true)
    {
        fill(40);

        textAlign(CENTER);

        textSize(9);


        text(
            "FRAME DESYNC",
            width / 2,
            475
        );
    }


    if(
        figureGone == true &&
        cluesFound < 3
    )
    {
        fill(35);

        textAlign(CENTER);

        textSize(8);


        text(
            "render corrected",
            width / 2,
            475
        );
    }


    if(cluesFound == 3)
    {
        fill(100);

        textAlign(CENTER);

        textSize(12);


        text(
            "3 sectors written to /archive/",
            width / 2,
            445
        );


        fill(48);

        textSize(9);


        text(
            "additional data detected beyond mapped area",
            width / 2,
            467
        );
    }
}



// return easter egg
function returnField()
{
    returnTimer++;


    drawField();


    // figure appears behind the trees
    if(
        returnTimer > 25 &&
        returnTimer < 135
    )
    {
        drawWomanShadow();
    }


    drawTrees();

    flashlight();


    if(returnTimer > 80)
    {
        drawGlitch();
    }


    if(returnTimer > 170)
    {
        window.location.href =
            "index.html" +
            window.location.search;
    }
}



// human-shaped shadow
function drawWomanShadow()
{
    var womanX = 475;
    var womanY = 250;


    noStroke();

    fill(2,2,3);



    // long hair behind the body
    ellipse(
        womanX - 11,
        womanY - 50,
        18,
        95
    );


    ellipse(
        womanX + 11,
        womanY - 50,
        18,
        95
    );


    // top of hair
    ellipse(
        womanX,
        womanY - 79,
        38,
        42
    );


    // head
    ellipse(
        womanX,
        womanY - 72,
        22,
        27
    );


    // neck
    rect(
        womanX - 4,
        womanY - 59,
        8,
        12
    );


    // shoulders
    ellipse(
        womanX,
        womanY - 43,
        42,
        18
    );


    // torso with visible waist
    quad(
        womanX - 15,
        womanY - 44,

        womanX + 15,
        womanY - 44,

        womanX + 10,
        womanY + 5,

        womanX - 10,
        womanY + 5
    );


    // arms
    stroke(2,2,3);

    strokeWeight(6);


    line(
        womanX - 14,
        womanY - 38,
        womanX - 21,
        womanY + 24
    );


    line(
        womanX + 14,
        womanY - 38,
        womanX + 21,
        womanY + 24
    );


    noStroke();


    // skirt
    quad(
        womanX - 10,
        womanY + 3,

        womanX + 10,
        womanY + 3,

        womanX + 25,
        womanY + 66,

        womanX - 25,
        womanY + 66
    );


    // legs
    stroke(2,2,3);

    strokeWeight(6);


    line(
        womanX - 9,
        womanY + 65,
        womanX - 10,
        330
    );


    line(
        womanX + 9,
        womanY + 65,
        womanX + 10,
        330
    );


    noStroke();
}



// screen corruption
function drawGlitch()
{
    var glitchX =
        Math.floor(
            Math.random() *
            width
        );


    var glitchY =
        Math.floor(
            Math.random() *
            height
        );


    var glitchWidth =
        Math.floor(
            Math.random() *
            300
        ) + 40;


    fill(180,180,190,25);

    noStroke();


    rect(
        glitchX,
        glitchY,
        glitchWidth,
        4
    );


    if(returnTimer > 115)
    {
        var secondX =
            Math.floor(
                Math.random() *
                width
            );


        fill(0);


        rect(
            secondX,
            0,
            8,
            height
        );


        fill(100,100,110,20);


        rect(
            0,
            Math.floor(
                Math.random() *
                height
            ),
            width,
            10
        );
    }


    if(returnTimer > 145)
    {
        fill(210);

        textAlign(CENTER);

        textSize(9);


        text(
            "FIELD_17 // SOURCE CHANGED",
            width / 2,
            475
        );
    }
}



// mouse
function mousePressed()
{
    if(started == false)
    {
        started = true;
    }

    else if(returning == false)
    {
        checkClues();
    }
}



// check clues
function checkClues()
{
    var photoDistance =
        dist(
            mouseX,
            mouseY,
            photoX,
            photoY
        );


    var tapeDistance =
        dist(
            mouseX,
            mouseY,
            tapeX,
            tapeY
        );


    var entryDistance =
        dist(
            mouseX,
            mouseY,
            entryX,
            entryY
        );



    if(
        photoDistance < 35 &&
        photoFound == false
    )
    {
        photoFound = true;

        cluesFound++;
    }



    if(
        tapeDistance < 35 &&
        tapeFound == false
    )
    {
        tapeFound = true;

        cluesFound++;
    }



    if(
        entryDistance < 35 &&
        entryFound == false
    )
    {
        entryFound = true;

        cluesFound++;
    }


    updateArchiveLink();
}



// load files
function loadFoundClues()
{
    var pageInformation =
        window.location.search;


    if(
        pageInformation.includes(
            "photo=1"
        )
    )
    {
        photoFound = true;

        cluesFound++;
    }


    if(
        pageInformation.includes(
            "tape=1"
        )
    )
    {
        tapeFound = true;

        cluesFound++;
    }


    if(
        pageInformation.includes(
            "entry=1"
        )
    )
    {
        entryFound = true;

        cluesFound++;
    }
}



// archive link
function updateArchiveLink()
{
    var pageInformation = "?";


    if(photoFound == true)
    {
        pageInformation +=
            "photo=1&";
    }


    if(tapeFound == true)
    {
        pageInformation +=
            "tape=1&";
    }


    if(entryFound == true)
    {
        pageInformation +=
            "entry=1&";
    }


    if(pageInformation == "?")
    {
        pageInformation = "";
    }

    else
    {
        pageInformation =
            pageInformation.substring(
                0,
                pageInformation.length - 1
            );
    }


    document.getElementById(
        "returnArchive"
    ).href =
        "archive.html" +
        pageInformation;



    if(cluesFound > 0)
    {
        document.getElementById(
            "archiveMessage"
        ).innerHTML =
            cluesFound +
            " sector(s) written to archive.";
    }
}