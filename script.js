Shery.imageEffect(".bg-page", { 
    style: 5, 
    config: {
        "a": {"value": 1, "range": [0,30]},
        "b": {"value": 1, "range": [-1,1]},
        "aspect": {"value": 1.8822947576656774},
        "gooey": {"value": true},
        "infiniteGooey": {"value": true},
        "durationOut": {"value": 1.0, "range": [0.1,5]},
        "durationIn": {"value": 1.5, "range": [0.1,5]},
        "displaceAmount": {"value": 1}, // Image Zoomer disabled
        "masker": {"value": true},
        "maskVal": {"value": 0, "range": [1,5]},
        "scrollType": {"value": 0},
        "geoVertex": {"range": [1,64], "value": 0},
        "noEffectGooey": {"value": false},
        "onMouse": {"value": 1}, // disables mouse zoom
        "noise_speed": {"value": 1.22, "range": [0,10]}, // from Gooey Panel speed
        "metaball": {"value": 0.12, "range": [0,2]},
        "discard_threshold": {"value": 0.50, "range": [0,1]},
        "antialias_threshold": {"value": 0.0, "range": [0,0.1]},
        "noise_height": {"value": 0.47, "range": [0,2]},
        "noise_scale": {"value": 10.0, "range": [0,100]} // Scale from Gooey Panel
    }, 
    gooey: true 
});

var elems = document.querySelectorAll("#small-text, #large-text, #city, #car, #number");

elems.forEach(function (elem) {
    var texts = elem.querySelectorAll("h1, h3");
    var index = 0;
    var isAnimating = false; 

    document.querySelector(".main").addEventListener("click", function () {
        if (isAnimating) return; 
        isAnimating = true;

        gsap.to(texts[index], {
            top: "-=100%",
            ease: "expo.inOut",
            duration: 1,
            onComplete: function () {
                gsap.set(this._targets[0], { top: "100%" });
            }
        });

        index = (index + 1) % texts.length;

        gsap.to(texts[index], {
            top: "0%",
            ease: "expo.inOut",
            duration: 1,
            onComplete: function () {
                isAnimating = false;
            }
        });
    });
});

