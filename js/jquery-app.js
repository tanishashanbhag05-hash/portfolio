(function ($) {
  "use strict";

  if (!$) return;

  $(function () {
    // 1. Project category filter & live keyword search (projects.html)
    const $filterButtons = $("[data-filter]");
    const $projectCards = $("[data-category]");
    const $searchInput = $("#project-search");
    const $filterStatus = $("#projects-filter-status");
    const $emptyState = $("#projects-empty");
    let activeCategory = "all";

    function applyProjectFilters() {
      const query = $.trim($searchInput.val() || "").toLowerCase();
      let visibleCount = 0;

      $projectCards.each(function () {
        const $card = $(this);
        const matchesCategory = activeCategory === "all" || $card.attr("data-category") === activeCategory;
        const cardText = $card.text().toLowerCase();
        const matchesSearch = !query || cardText.indexOf(query) !== -1;

        if (matchesCategory && matchesSearch) {
          visibleCount += 1;
          $card.addClass("is-revealed").stop(true, true).fadeIn(180);
        } else {
          $card.stop(true, true).hide();
        }
      });

      if ($emptyState.length) {
        $emptyState.prop("hidden", visibleCount > 0);
      }

      const categoryLabel = activeCategory === "all" ? "all categories" : activeCategory.toUpperCase();
      $filterStatus.text("Showing " + visibleCount + " project(s) in " + categoryLabel + ".");
    }

    if ($filterButtons.length && $projectCards.length) {
      $filterButtons.on("click", function () {
        const $btn = $(this);
        activeCategory = $btn.attr("data-filter");
        $filterButtons.attr("aria-pressed", "false");
        $btn.attr("aria-pressed", "true");
        applyProjectFilters();
      });

      if ($searchInput.length) {
        $searchInput.on("input", applyProjectFilters);
      }
    }

    // 2. Smooth skill meter entrance animation (skills.html)
    const $skillBars = $("[data-skill-level]");
    if ($skillBars.length) {
      $skillBars.each(function () {
        const $bar = $(this);
        const level = $bar.attr("data-skill-level");
        $bar.css("inline-size", "0%");
        window.setTimeout(function () {
          $bar.css("inline-size", level + "%");
        }, 120);
      });
    }

    // 3. Copy-to-clipboard buttons (contact.html & resume.html)
    $("[data-copy-text]").on("click", function () {
      const $button = $(this);
      const text = $button.attr("data-copy-text");
      const targetId = $button.attr("data-copy-status");
      const $status = targetId ? $("#" + targetId) : $();

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            $status.removeClass("is-error").text("Copied " + text + " to clipboard.");
          },
          function () {
            $status.addClass("is-error").text("Copy failed; please select and copy manually.");
          }
        );
      } else {
        $status.text("Contact detail: " + text);
      }
    });

    // 4. Accessible contact form validation & mailto draft builder (contact.html)
    const form = document.getElementById("contact-form");
    if (!form) return;

    const $form = $(form);
    const $fields = $form.find("input[required], textarea[required]");
    const $status = $("#contact-status");
    const messages = {
      name: "Please enter your full name.",
      email: "Please enter your email address.",
      subject: "Please enter a subject.",
      message: "Please write a message."
    };

    form.noValidate = true;

    function validateField(field) {
      let error = "";
      if (!field.value.trim()) {
        error = messages[field.name] || "This field is required.";
      } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
        error = "Please enter a valid email address.";
      }

      const $err = $("#" + field.id + "-error");
      $err.text(error).prop("hidden", !error);
      if (error) {
        $(field).attr("aria-invalid", "true");
      } else {
        $(field).removeAttr("aria-invalid");
      }
      return !error;
    }

    $fields.on("input blur", function () {
      if ($(this).is('[aria-invalid="true"]') || this.value.trim() !== "") {
        validateField(this);
      }
    });

    $form.on("submit", function (event) {
      let firstInvalid = null;
      $fields.each(function () {
        if (!validateField(this) && !firstInvalid) {
          firstInvalid = this;
        }
      });

      if (firstInvalid) {
        event.preventDefault();
        $status.addClass("is-error").text("Please fix the highlighted fields before sending.");
        firstInvalid.focus();
        return;
      }

      event.preventDefault();
      const name = $.trim($("#contact-name").val());
      const email = $.trim($("#contact-email").val());
      const subject = $.trim($("#contact-subject").val());
      const message = $.trim($("#contact-message").val());

      const body = message + "\r\n\r\nFrom: " + name + " <" + email + ">";
      const recipient = $form.attr("data-recipient") || "tanishaa.shanbhag@gmail.com";
      const mailtoUrl =
        "mailto:" +
        encodeURIComponent(recipient) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      $status.removeClass("is-error").text("Opening your email client with the prepared message...");
      window.location.href = mailtoUrl;
    });
  });
})(window.jQuery);
