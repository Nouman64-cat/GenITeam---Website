/*----------------------------------------------------*/
/*  Contact Form Section
/*----------------------------------------------------*/
$("#contact").submit(function (e) {
  $("#submit1").prop("disabled", true);
  document.getElementById("submit1").style.pointerEvents = "none";

  var $successAlert = $(".alert-success");
  var $errorAlert = $(".error");
  var defaultSuccessMessage = $successAlert.text();
  var genericErrorMessage = "We couldn't submit your request. Please try again.";
  function clearStatus() {
    $successAlert.stop(true, true).hide().text(defaultSuccessMessage);
    $errorAlert.stop(true, true).hide().text("");
  }

  function showSuccess(message) {
    clearStatus();
    $successAlert.text(message || defaultSuccessMessage);
    $successAlert.fadeIn(1000).delay(3000).fadeOut(1000);
  }

  function showError(message) {
    clearStatus();
    var safeMessage = message || genericErrorMessage;
    $errorAlert.text(safeMessage);
    $errorAlert.fadeIn(1000).delay(5000).fadeOut(1000);
  }

  function enableSubmit() {
    document.getElementById("submit1").style.pointerEvents = "all";
    $("#submit1").prop("disabled", false);
  }

  function resetFormFields() {
    var contactForm = document.getElementById("contact");
    if (contactForm && typeof contactForm.reset === "function") {
      contactForm.reset();
    }
    var nameField = document.getElementById("name");
    if (nameField) nameField.value = "";
    var emailField = document.getElementById("email");
    if (emailField) emailField.value = "";
    var phoneField = document.getElementById("phone");
    if (phoneField) phoneField.value = "";
    var messageField = document.getElementById("text");
    if (messageField) messageField.value = "";
  }

  function handleSuccess(message) {
    showSuccess(message);
    resetFormFields();
    enableSubmit();
  }

  function handleFailure(message) {
    showError(message);
    enableSubmit();
  }

  clearStatus();

  var name = $("#name").val();
  var email = $("#email").val();
  var phone = $("#phone").val();
  var text = $("#text").val();
  var gatext = text;

  console.log(name, phone);
  // gatext = gatext.replace(/[^\w\s]/gi, "");

  text = text.replace(/\"/gi, "|");

  text = text.replace(/(\r\n|\n|\r)/gi, ". ");
  // text = text.replace(/\./gi, "/");

  text = encodeURIComponent(text);

  // alert(gatext);

  var dataString =
    "q_name2=" +
    name +
    "&q_email2=" +
    email +
    "&c_phone=" +
    phone +
    "&q_message2=" +
    gatext;

  var ga4_data = "Name=" + name + ",Email=" + email + ",Phone=" + phone;
  //console.log(dataString);
  var ga4_message = "Message = " + gatext;
  //ga_calling('Clicked 5 JS Submit Pressed',dataString );

  ga_calling("JS Submit Pressed", dataString);
  // ga4_calling("JS Submit Data", ga4_data);
  ga4_calling("JS Submit Message", ga4_message);
  e.preventDefault();

  function isValidEmail(emailAddress) {
    var pattern = new RegExp(
      /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?$/i
    );
    return pattern.test(emailAddress);
  }

  function isValidPhone(phone) {
    var pattern = new RegExp(/^[0-9-]/i);
    return pattern.test(phone);
  }

  if (isValidEmail(email) && text.length >= 10 && name.length > 1) {
    var country = localStorage.getItem("country");

    $.ajax({
      type: "GET",
      url:
        "https://qk85hl7qyk.execute-api.us-east-1.amazonaws.com/?" +
        "name=" +
        name +
        "email=" +
        email +
        "phone=" +
        phone +
        "message=" +
        text,
      error: function () {
        console.error("Primary contact submission failed");
        handleFailure(genericErrorMessage);
      },
      success: function (response) {
        if (response.message === "Qualified") {
          $.ajax({
            type: "GET",
            url:
              "https://n9u3n7tc8g.execute-api.us-east-1.amazonaws.com/Fstagging/helloworld?key1=" +
              name +
              "&key2=" +
              email +
              "&key3=" +
              phone +
              "&key8=" +
              response.message +
              "&key4=" +
              text +
              "&key5=" +
              country +
              "&key6=" +
              encodeURIComponent(window.location.href),
            error: function () {
              console.error("error");

              ga_calling("Quote Request", dataString);
              ga_calling("Quote Message", response.message + "---" + gatext);
              gtag_report_conversion("https://www.geniteam.com/aiservices/");

              handleSuccess();
            },
            success: function (data) {
              ga_calling("Quote Request", dataString);
              ga_calling("Quote Message", response.message + "---" + gatext);

              gtag_report_conversion("https://www.geniteam.com/aiservices/");
              handleSuccess();
            },
          });
        } else {
          $.ajax({
            type: "GET",
            url:
              "https://n9u3n7tc8g.execute-api.us-east-1.amazonaws.com/Fstagging/helloworld?key1=" +
              name +
              "&key2=" +
              email +
              "&key3=" +
              phone +
              "&key8=" +
              response.message +
              "&key4=" +
              text +
              "&key5=" +
              country +
              "&key6=" +
              encodeURIComponent(window.location.href),
            error: function () {
              console.error("error");
              ga_calling("Quote Request", dataString);
              ga_calling("Quote Message", response.message + "---" + gatext);

              handleSuccess();
            },
            success: function (data) {
              ga_calling("Quote Request", dataString);
              ga_calling("Quote Message", response.message + "---" + gatext);

              handleSuccess();
            },
          });
        }
      },
    });
  } else {
    $(".loading-mask").hide();

    var validationMessage = "";
    if (!isValidEmail(email))
      validationMessage = "Please enter valid email address";
    else if (text.length < 10)
      validationMessage = "Message text should be at least 10 characters";
    else if (name.length <= 1)
      validationMessage = "Name should be at least of 2 characters";

    handleFailure(validationMessage || genericErrorMessage);
  }

  setTimeout(function () {
    $("#submit1").prop("disabled", false);
    document.getElementById("submit1").style.pointerEvents = "all";
  }, 5000);

  return false;
});

/* For click events on all fields*/
var evt_field_c1 = true;
var evt_field_c2 = true;
var evt_field_filled_c2 = true;
var evt_field_c3 = true;
var evt_field_c4 = true;

$("#name").focus(function () {
  if (evt_field_c1 == true) {
    ga_calling("Clicked 1 Name Field", "");
    evt_field_c1 = false;
    // console.log(evt_field_c1);
  }
});

$("#email").focus(function () {
  if (evt_field_c2 == true) {
    ga_calling("Clicked 2 Email Field", "");
    evt_field_c2 = false;
  }
});

$("#email").blur(function () {
  if ($(this).val() != "") {
    ga_calling("Clicked 2.2 Email Filled", $("#email").val());
    // evt_field_filled_c2 = false;
  }
});

$("#phone").focus(function () {
  if (evt_field_c3 == true) {
    ga_calling("Clicked 3 Phone Field", "");
    evt_field_c3 = false;
  }
});

$("#text").focus(function () {
  if (evt_field_c4 == true) {
    ga_calling("Clicked 4 Message Field", "");
    evt_field_c4 = false;
  }
});

function validateEmail() {
  var email = document.getElementById("email").value;
  var re = /\S+@\S+\.\S+/;
  var a = re.test(email);
  if (a) {
    //ga_calling('Clicked 2.2 Email Filled', email);
  }
}
/* For click event on heder links */
function EventOnLoad() {
  //ga_calling('0. Landed on Page', '');
  ga_calling("Landed on Page", "");
}
function ga_calling(type, data) {
  var page_url = $(location).attr("href"); //"http://games.geniteam.com"
  ga("send", "event", "gamedevagency", type, page_url + " - " + data, 1);
  // if (type !== "JS Submit Pressed" || type !== "Quote Request"){
  gtag("event", "gamedevagency", {
    event_category: type,
    event_label: data,
  });
  // }
}

function ga4_calling(type, data) {
  gtag("event", "gamedevagency", {
    event_category: type,
    event_label: data,
  });
}

/* For Scroll to specific Section */

var enabledScrollEvent = true;

var sectionEventConfigs = [
  { selector: "#header", message: "Start Showing: 1. Header", fired: false },
  {
    selector: "#clients",
    message: "Start Showing: 2. Our Trusted Clients",
    fired: false,
  },
  {
    selector: "#whywork",
    message: "Start Showing: 3. Why Work With Us",
    fired: false,
  },
  {
    selector: "#casestudy",
    message: "Start Showing: 4. Our Case Studies",
    fired: false,
  },
  {
    selector: "#industries",
    message: "Start Showing: 5. Industries We Serve",
    fired: false,
  },
  {
    selector: "#requestquote",
    message: "Start Showing: 6. Contact Us",
    fired: false,
  },
  { selector: "#footer", message: "Start Showing: 7. Footer", fired: false },
];

function fireSectionEvent(config) {
  if (config.fired || enabledScrollEvent === false) return;
  ga_calling(config.message, "");
  config.fired = true;
}

if ("IntersectionObserver" in window) {
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && entry.target.__sectionEventConfig) {
          fireSectionEvent(entry.target.__sectionEventConfig);
          if (entry.target.__sectionEventConfig.fired) {
            observer.unobserve(entry.target);
          }
        }
      });
    },
    { threshold: 0.25 }
  );

  sectionEventConfigs.forEach(function (config) {
    var element = document.querySelector(config.selector);
    if (element) {
      element.__sectionEventConfig = config;
      observer.observe(element);
    }
  });
} else if (typeof jQuery !== "undefined" && jQuery.fn && jQuery.fn.appear) {
  sectionEventConfigs.forEach(function (config) {
    var $el = jQuery(config.selector);
    if ($el.length) {
      $el.appear(function () {
        fireSectionEvent(config);
      });
    }
  });
} else {
  // Simple fallback for environments without IntersectionObserver or appear.js
  var fallbackHandler = function () {
    sectionEventConfigs.forEach(function (config) {
      if (config.fired) return;
      var el = document.querySelector(config.selector);
      if (!el) return;
      var rect = el.getBoundingClientRect();
      var inView =
        rect.top < window.innerHeight * 0.75 &&
        rect.bottom > window.innerHeight * 0.25;
      if (inView) {
        fireSectionEvent(config);
      }
    });
  };

  window.addEventListener("scroll", fallbackHandler, { passive: true });
  window.addEventListener("load", fallbackHandler);
  window.addEventListener("resize", fallbackHandler);
  fallbackHandler();
}

/*
function tp_link(data){
  enabledScrollEvent=false;
  //console.log("Stop Event Log");
  setTimeout(function() {
            enabledScrollEvent=true;
      //console.log("Resume Event Log");
        }, 2000);
  ga_calling(data,'');



}
*/

function tp_link(data, section) {
  enabledScrollEvent = false;
  console.log("Stop Event Log");
  setTimeout(function () {
    enabledScrollEvent = true;
    //console.log("Resume Event Log");
  }, 2000);

  ga_calling(data, "");
}

function ismobile() {
  var check = false;
  (function (a) {
    if (
      /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(
        a
      ) ||
      /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(
        a.substr(0, 4)
      )
    )
      check = true;
  })(navigator.userAgent || navigator.vendor || window.opera);
  return check;
}
