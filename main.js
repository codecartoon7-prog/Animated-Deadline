// Init
var $ = jQuery;
var animationTime = 20,
  days = 7;

$(document).ready(function () {
  // Create floating particles
  createParticles();

  // timer arguments:
  //   #1 - time of animation in mileseconds,
  //   #2 - days to deadline

  $("#progress-time-fill, #death-group").css({
    "animation-duration": animationTime + "s",
  });

  var deadlineAnimation = function () {
    setTimeout(function () {
      $("#designer-arm-grop").css({ "animation-duration": "1.5s" });
    }, 0);

    setTimeout(function () {
      $("#designer-arm-grop").css({ "animation-duration": "1s" });
    }, 4000);

    setTimeout(function () {
      $("#designer-arm-grop").css({ "animation-duration": "0.7s" });
    }, 8000);

    setTimeout(function () {
      $("#designer-arm-grop").css({ "animation-duration": "0.3s" });
    }, 12000);

    setTimeout(function () {
      $("#designer-arm-grop").css({ "animation-duration": "0.2s" });
    }, 15000);

    // Kill designer when ghost reaches
    setTimeout(function () {
      killDesigner();
    }, 19000);
  };

  function timer(totalTime, deadline) {
    var time = totalTime * 1000;
    var dayDuration = time / deadline;
    var actualDay = deadline;
    var timer = setInterval(countTime, dayDuration);
    function countTime() {
      --actualDay;
      $(".deadline-days .day").text(actualDay);
      if (actualDay == 0) {
        clearInterval(timer);
        $(".deadline-days .day").text(deadline);
      }
    }
  }

  var deadlineText = function () {
    var $el = $(".deadline-days");
    var html =
      '<div class="mask-red"><div class="inner">' +
      $el.html() +
      '</div></div><div class="mask-white"><div class="inner">' +
      $el.html() +
      "</div></div>";
    $el.html(html);
  };

  // Kill designer animation
  function killDesigner() {
    $("#designer-group").css({
      animation: "designer-killed 1s forwards",
    });

    // Make ghost attack animation - fixed positioning
    $("#death-group").css({
      "animation-name": "ghost-attack",
      "animation-duration": "1s",
      "animation-fill-mode": "forwards",
      "animation-iteration-count": "1",
    });

    $("#death-tool").css({
      animation: "ghost-tool-attack 1s forwards",
    });

    // Make flames more dramatic
    $("#red-flame, #yellow-flame, #white-flame").css({
      "animation-duration": "100ms, 50ms",
    });

    // Add particle explosion
    createExplosion(516, 100);
  }

  // Create floating particles
  function createParticles() {
    const colors = ["#ff3366", "#ff9933", "#33ccff", "#9933ff"];
    const container = $("body");

    for (let i = 0; i < 15; i++) {
      const particle = $("<div class='particle'></div>");
      const size = Math.random() * 6 + 2;
      const color = colors[Math.floor(Math.random() * colors.length)];

      particle.css({
        position: "absolute",
        width: size + "px",
        height: size + "px",
        background: color,
        borderRadius: "50%",
        top: "100%",
        left: Math.random() * 100 + "%",
        opacity: 0,
        zIndex: 0,
        animation: `particle-move ${Math.random() * 10 + 10}s linear infinite`,
        animationDelay: Math.random() * 10 + "s",
        filter: "blur(1px)",
      });

      container.append(particle);
    }
  }

  // Create explosion effect
  function createExplosion(x, y) {
    const container = $("body");
    const colors = ["#ff3366", "#ff9933", "#33ccff", "#ffffff"];

    for (let i = 0; i < 20; i++) {
      const particle = $("<div class='explosion-particle'></div>");
      const size = Math.random() * 8 + 2;
      const color = colors[Math.floor(Math.random() * colors.length)];

      particle.css({
        position: "absolute",
        width: size + "px",
        height: size + "px",
        background: color,
        borderRadius: "50%",
        top: y + "px",
        left: x + "px",
        opacity: 1,
        zIndex: 2,
        animation: `explosion ${Math.random() * 0.5 + 0.5}s ease-out forwards`,
        filter: "blur(1px)",
      });

      container.append(particle);

      // Remove particle after animation
      setTimeout(() => {
        particle.remove();
      }, 1000);
    }

    // Add CSS for explosion animation
    if (!$("#explosion-style").length) {
      $("head").append(`
              <style id="explosion-style">
                @keyframes explosion {
                  0% {
                    transform: translate(0, 0) scale(1);
                    opacity: 1;
                  }
                  100% {
                    transform: translate(${Math.random() * 100 - 50}px, ${
        Math.random() * 100 - 50
      }px) scale(0);
                    opacity: 0;
                  }
                }
              </style>
            `);
    }
  }

  deadlineText();

  deadlineAnimation();
  timer(animationTime, days);

  setInterval(function () {
    timer(animationTime, days);
    deadlineAnimation();

    // Reset designer after kill
    setTimeout(function () {
      $("#designer-group").css({
        animation: "none",
      });

      // Reset ghost animations
      $("#death-group").css({
        "animation-name": "walk",
        "animation-duration": "20s",
        "animation-fill-mode": "none",
        "animation-iteration-count": "infinite",
      });

      $("#death-tool").css({
        animation: "move-tool 3s ease infinite",
      });
    }, 20000);

    console.log("begin interval", animationTime * 1000);
  }, animationTime * 1000);
});
