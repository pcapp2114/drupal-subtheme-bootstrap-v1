
// Using css to fix the class placeholder instead
// A conflict of the "placeholder" class between the kernel and bootstrap.
// @see https://www.drupal.org/project/bootstrap_barrio/issues/3228330
// (function ($) {
//   $(document).ready(function () {
//     let placeholder = document.getElementsByClassName( "placeholder" );
//     [...placeholder].forEach( x => x.className += " drupal-placeholder" );
//     [...placeholder].forEach( x => x.classList.remove("placeholder") );
//   });
// })(jQuery);

// On forum node page
// 1 Move rate/vote widget under file upload field
// 2 Move posted by date under body field
// 3 Move Comments below text under rate table
// 4 Move subscription block below the rate/vote widget
// 5 Move comment anchor link below rate/vote widget
//
(function ($) {
  $(document).ready(function () {
    // First check if we are on a forum node
    if ($('.forum-node-page').length > 0) {
      $(".forum-author-post-date").insertAfter(".field--name-body");
      $(".comments-below").insertBefore(".field--name-comment-forum");
      $(".rate-widget").insertAfter(".forum-author-post-date");
      $(".subscription-block").insertAfter(".rate-widget");
      $(".field--name-field-file-upload-forum-topic").insertBefore(".forum-author-post-date");
      $(".comment-add.nav-link").insertAfter(".rate-widget");
    } // end check if we are on a forum node
  });
})(jQuery);


// On forum list page
// Check if the class forum exists
// append class add-forum-button to class btn-secondary so we can style it
(function ($) {
  $(document).ready(function () {
    if ($('.forum').length > 0) {
      $('.btn-secondary').addClass('add-forum-button');
    }
  });
})(jQuery);

// ESCWEB-5407 Hide Instagram error message if displayed.
// And display a fallback Instagram image until the token is updated
(function ($) {
  $(document).ready(function () {
    if ($('.path-frontpage').length > 0) {
      // $('.block-instagram-lite:contains("Something went wrong! Please check")').html('<a href="https://www.instagram.com/energy"><div id="instagram-fallback"></div></a>');
      $('.block-instagram-lite:contains("No results found.")').html('<a href="https://www.instagram.com/energy"><div id="instagram-fallback"></div></a>');
    }
  });
})(jQuery);

(function ($, Drupal, drupalSettings) {
  Drupal.behaviors.Test1 = {
    attach: function attach(context, settings) {
      // blank example
    }
  };

  Drupal.behaviors.Test2 = {
    attach: function attach(context, settings) {
      //$(".test2").css("background-color", "red");
      //console.log("Hello world!");
      // blank example
    }
  };
})(jQuery, Drupal, drupalSettings);

// Communities of Practice Landing COP page
// Information title
(function ($) {
  $(document).ready(function () {
    if ($('.node--type-communities-of-practice').length > 0) {
      $( ".cop-information-left" ).prepend( "<div class='cop-information-header'>Information</div>" );
    }
  });
})(jQuery);

// User log in page
// Replace the default drupal link text from "login" to "Password Log in"
(function ($) {
  $(document).ready(function () {
    if ($('.user-login-form').length > 0) {
      $('#edit-submit').text('Password Log In');
    }
  });
})(jQuery);

// Drupal Forum Wave error Language attribute invalid
// Set attribute and value for missing forum language tag
(function ($) {
  $(document).ready(function () {
    if ($('.forum').length > 0) {
      $(".submitted a").attr("lang", "en");
    }
  });
})(jQuery);

// Membership Roster page list CSV export button
// Replace the default CSV text from "Download CSV" to "Download CSV file"
(function ($) {
  $(document).ready(function () {
    if ($('.view-membership-roster-updated').length > 0) {
      const element = $(".feed-icon");
      const textToReplace = element.text();
      const newText = textToReplace.replace("Download CSV", "Download CSV file");
      element.text(newText);
    }
  });
})(jQuery);

// Add to Cal module overrides for the Event node
// Alter the add to cal button
// https://www.drupal.org/project/addtocal
// Works together with javascript SASS - /sass/custom.scss
// Swap the main Add to calendar wrapper with the ul list links
(function ($) {
  $(document).ready(function () {
    if ($('.node--type-event').length > 0) {
// Create variables from the div wrappers
      div1 = $('.addtocal-container');
      div2 = $('ul.addtocal-links');
// Clone the div wrappers.
      tdiv1 = div1.clone();
      tdiv2 = div2.clone();
// Swap the divs
      div1.replaceWith(tdiv2);
      div2.replaceWith(tdiv1);
    }
  });
})(jQuery);

// Add to Cal module overrides
// Replace the text iCal / MS Outlook with Add to Outlook
(function ($) {
  $(document).ready(function () {
    if ($('.node--type-event').length > 0) {
      $('.addtocal-link > a').text('Add To Outlook');
    }
  });
})(jQuery);

// Event content type node
// Workaround - move Add to Cal block
// The date is displayed with a Views block rewrite instead
// Works together with css - Hide event date field
(function ($) {
  $(document).ready(function () {
    // First check if we are on an event node
    if ($('.node--type-event').length > 0) {
      $("ul.addtocal-links").insertAfter(".field--type-daterange");
    } // end check if we are on an event node
  });
})(jQuery);
