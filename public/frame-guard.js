      // Anti-clickjacking: allow framing only by same origin and the Lovable editor preview.
      (function () {
        if (window.top === window.self) return;
        try { if (window.top.location.origin === window.location.origin) return; } catch (e) {}
        var ref = document.referrer || "";
        if (/^https:\/\/([a-z0-9-]+\.)*(lovable\.dev|lovable\.app|lovableproject\.com)(\/|$)/i.test(ref)) return;
        if (/(^|\.)lovable(project)?\.(app|dev|com)$/i.test(location.hostname) && /preview/i.test(location.hostname)) return;
        document.documentElement.style.display = "none";
        try { window.top.location = window.self.location.href; } catch (e) {}
      })();
