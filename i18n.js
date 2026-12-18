/* English / French switch.
   The page is written in English. In French mode every visible text node is
   looked up in FR (exact match), then a few patterns handle dates, countries and
   counts in the History timeline. The English text is kept on each node, so the
   switch works both ways without a reload.
   Language choice: ?lang=fr|en, then the saved choice, then the browser language. */
(function () {
    const FR = {
        // Navigation & hero
        'ABOUT': 'BIO', 'MUSIC': 'MUSIQUE', 'SHOWS': 'CONCERTS', 'VIDEOS': 'VIDÉOS', 'HISTORY': 'HISTORIQUE', 'BOOKING': 'BOOKING',
        'Tribal Fusion &': 'Fusion tribale &', 'Saharan Blues': 'Blues saharien',
        'From the Oasis of Tagounite to the World.': "De l'oasis de Tagounite au monde entier.",
        'From the Oasis of Tagounite to the World': "De l'oasis de Tagounite au monde entier",
        'LISTEN NOW': 'ÉCOUTER', 'BOOK THE BAND': 'RÉSERVER LE GROUPE',

        // Biography
        'Biography': 'Biographie',
        "is a desert music band from Tagounite, an oasis town in Morocco's Daraa River Valley. Each member comes from a different tribe and brings their own musical tradition, and together they blend traditional tribal music with Saharan blues.":
            "est un groupe de musique du désert originaire de Tagounite, une oasis de la vallée du Drâa, au Maroc. Chaque membre vient d'une tribu différente et apporte sa propre tradition musicale : ensemble, ils mêlent musiques tribales traditionnelles et blues saharien.",
        'The result is a sound that could only come from the oases of the North African Sahara: Gnawa rhythms, Sahrawi, Amazigh, Regaga and Lkaaba traditions, with touches of blues and rock. Percussion, guitars and voices meet in Darija, Hassani and Tamazight, a multilingual expression of the many peoples of the valley.':
            "Le résultat est un son qui ne pouvait naître que dans les oasis du Sahara nord-africain : rythmes gnaoua, traditions sahraouie, amazighe, regaga et lkaaba, avec des touches de blues et de rock. Percussions, guitares et voix se rencontrent en darija, en hassani et en tamazight, expression multilingue des nombreux peuples de la vallée.",
        'Origin': 'Origine', 'Tagounite, Morocco': 'Tagounite, Maroc',
        'Genres': 'Genres', 'World, Desert Blues, Tribal': 'World, blues du désert, tribal',
        'Active since': 'Actif depuis', 'Label': 'Label',
        '"Daraa Tribes sings in Darija, Hassani and Tamazight, the languages of the many peoples of the Daraa Valley."':
            '« Daraa Tribes chante en darija, en hassani et en tamazight, les langues des nombreux peuples de la vallée du Drâa. »',
        'On stage, their energy, emotional power and ceremonial feel turn every show into a shared ritual of connection and rhythm.':
            'Sur scène, leur énergie, leur intensité et leur dimension cérémonielle transforment chaque concert en un rituel partagé de rythme et de communion.',
        'The band was co-founded by singer and percussionist': 'Le groupe a été cofondé par le chanteur et percussionniste',
        '(1994–2024), whose powerful voice and djembe shaped its early sound. He passed away in July 2024, and his voice lives on in every song.':
            "(1994–2024), dont la voix puissante et le djembé ont façonné le premier son du groupe. Il nous a quittés en juillet 2024, et sa voix vit dans chaque chanson.",
        "The Group's Name Speaks For Itself": 'Le nom du groupe parle de lui-même',
        'The valley from which they come.': "La vallée d'où ils viennent.",
        'The people and spirits they represent.': "Les peuples et les esprits qu'ils représentent.",
        'Coming together to build a modern nomadic soundscape': 'Réunis pour créer un univers sonore nomade et moderne',
        'that crosses borders and generations.': 'qui traverse les frontières et les générations.',

        // Music
        'Listen': 'Écouter', 'LATEST RELEASE': 'DERNIÈRE SORTIE',
        'From the EP Torat Vol. 1 · 2024': "Extrait de l'EP Torat Vol. 1 · 2024",
        'Listen on': 'Écouter sur',

        // Upcoming shows
        'On tour': 'En tournée', 'UPCOMING SHOWS': 'PROCHAINS CONCERTS',
        'New dates coming soon.': 'Nouvelles dates bientôt annoncées.', 'Booking enquiries': 'Demandes de booking',
        'Tickets': 'Billets', 'Next show': 'Prochain concert',
        'Want Daraa Tribes at your festival?': 'Vous voulez Daraa Tribes dans votre festival ?',

        // Videos
        'WATCH': 'REGARDER', 'OFFICIAL & LIVE VIDEOS': 'CLIPS & VIDÉOS LIVE',
        'Official Videos': 'Clips officiels', 'Live Videos': 'Vidéos live',
        'Lakbayl (The Tribes)': 'Lakbayl (Les Tribus)',
        'Official Music Video': 'Clip officiel', 'Official Lyric Video · Torat Vol. 1': 'Lyric video officielle · Torat Vol. 1',
        'Official Video': 'Vidéo officielle',
        'Live at Afrikafestival Hertme 2019 · Netherlands': "Live à l'Afrikafestival Hertme 2019 · Pays-Bas",
        "Live at Les Hebdos de l'été, Florac · France": "Live aux Hebdos de l'été, Florac · France",
        'All videos': 'Toutes les vidéos', 'Live performances & playlists': 'Concerts filmés & playlists',

        // Band
        'THE TRIBE': 'LA TRIBU', 'MEET THE BAND': 'LE GROUPE',
        'LEAD VOCALS / LEAD GUITAR': 'CHANT / GUITARE SOLO',
        // Short member bios (placeholders until each member sends his own)
        "A founding member from Tagounite, Rachid leads the songs with his voice and desert-blues guitar. He has also played for Playing For Change's Live Outside series.":
            'Membre fondateur originaire de Tagounite, Rachid porte les chansons de sa voix et de sa guitare blues du désert. Il a aussi joué pour la série Live Outside de Playing For Change.',
        "A founding member, Mustapha holds the groove on rhythm guitar. Off stage he is often the band's voice with festivals and press abroad.":
            "Membre fondateur, Mustapha tient le groove à la guitare rythmique. Hors scène, il est souvent la voix du groupe auprès des festivals et de la presse à l'étranger.",
        "A founding member, Hafid brings the ritual rhythms of the Daraa Valley, like Lkaaba, into the band's electric sound on cajón and krakebs.":
            'Membre fondateur, Hafid fait entrer les rythmes rituels de la vallée du Drâa, comme la lkaaba, dans le son électrique du groupe, au cajón et aux krakebs.',
        'A founding member, Abdelkebir anchors the band on bass, linking the Regaga rhythms of the valley with the pulse of desert blues.':
            'Membre fondateur, Abdelkebir ancre le groupe à la basse et relie les rythmes regaga de la vallée à la pulsation du blues du désert.',
        'RHYTHM GUITAR / BACKING VOCALS': 'GUITARE RYTHMIQUE / CHŒURS',
        'Collective songwriting; linguistic/organizational bridge in international collaborations': "Écriture collective ; lien linguistique et organisationnel dans les collaborations internationales",
        'PERCUSSION (CAJÓN/KRAKEBS) / BACKING VOCALS': 'PERCUSSIONS (CAJÓN/KRAKEBS) / CHŒURS',
        'Polyrhythms and ritual patterns (Lkaaba) integrated into an electric set': 'Polyrythmies et motifs rituels (lkaaba) intégrés à un set électrique',
        'BASS / BACKING VOCALS': 'BASSE / CHŒURS',
        'Grounding rhythm section between Regaga and desert‑blues groove; full‑band live set': 'Section rythmique entre regaga et groove blues du désert ; set live en formation complète',

        // Discography
        'Releases': 'Sorties', 'DISCOGRAPHY': 'DISCOGRAPHIE',

        // History
        'Live Performance History': 'Historique des concerts', 'ARTISTIC BIOGRAPHY': 'PARCOURS ARTISTIQUE',
        'Show less': 'Voir moins', 'Laureate': 'Lauréat',
        'MOROCCO TOUR': 'TOURNÉE AU MAROC', 'CINEMA CONCERT': 'CINÉ-CONCERT',
        'ARTISTIC RESIDENCY IN SHERBROOKE': 'RÉSIDENCE ARTISTIQUE À SHERBROOKE',
        'NIGHT MARKET OF RIOLS': 'MARCHÉ NOCTURNE DE RIOLS', 'FESTIVAL OF HANDICRAFTS': "FESTIVAL DE L'ARTISANAT",
        'CONCERT FOR EARTH DAY': 'CONCERT POUR LE JOUR DE LA TERRE', 'FESTIVAL OF NOMADS': 'FESTIVAL DES NOMADES',
        'CARAVAN FOR PEACE': 'CARAVANE POUR LA PAIX', 'DESERT FESTIVAL IN BAMAKO': 'FESTIVAL DU DÉSERT DE BAMAKO',
        'FESTIVAL OF SÉGOU': 'FESTIVAL DE SÉGOU',
        'On the road': 'Sur la route', 'LIVE THROUGH THE YEARS': 'LA SCÈNE AU FIL DES ANS',
        'From the Daraa Valley to stages across Europe and North America': "De la vallée du Drâa aux scènes d'Europe et d'Amérique du Nord",

        // Press
        'As featured in': 'Ils parlent de nous', 'IN THE PRESS': 'DANS LA PRESSE',
        'August 2020': 'Août 2020', 'Visa For Music, December 2017': 'Visa For Music, décembre 2017',

        // Booking banner & section
        'BRING THE DESERT': 'FAITES VENIR LE DÉSERT', 'TO YOUR': 'SUR VOTRE', 'STAGE': 'SCÈNE',
        'Festivals · Concerts · Private events': 'Festivals · Concerts · Événements privés',
        'Book Daraa Tribes': 'Réserver Daraa Tribes',
        'Get in touch': 'Contact', 'CONTACT & BOOKING': 'CONTACT & BOOKING',
        'For festivals, concerts, press and collaborations, send us a booking request or contact the team directly.':
            "Festivals, concerts, presse ou collaborations : envoyez-nous une demande de booking ou contactez directement l'équipe.",
        'Copy': 'Copier', 'Copied': 'Copié',
        'For festivals, concerts, press and collaborations, send us a booking request or contact the right person below.':
            "Festivals, concerts, presse ou collaborations : envoyez-nous une demande de booking ou contactez la bonne personne ci-dessous.",
        'Booking · Worldwide': 'Booking · Monde', 'UK booking · Smugglers Agency': 'Booking Royaume-Uni · Smugglers Agency',
        'Management': 'Management', 'Email': 'E-mail', 'PDF · 5 MB': 'PDF · 5 Mo',
        'The team': "L'équipe", 'Direct contacts': 'Contacts directs',
        'Management & label': 'Management & label', 'Europe · Crossover Frequencies': 'Europe · Crossover Frequencies',
        'UK · Smugglers Agency': 'Royaume-Uni · Smugglers Agency',
        'Morocco & worldwide': 'Maroc & monde', 'Worldwide': 'Monde', 'Morocco &': 'Maroc &', 'worldwide': 'monde', 'United Kingdom': 'Royaume-Uni',
        'Booking manager': 'Responsable booking', 'Manager': 'Manager',
        'Label · Coral Riff': 'Label · Coral Riff', 'UK booking · Smugglers': 'Booking Royaume-Uni · Smugglers',
        'Fast reply': 'Réponse rapide', 'Press kit': 'Dossier de presse', 'PDF, 5 MB': 'PDF, 5 Mo',
        'Booking request': 'Demande de booking', 'Reply within 48h': 'Réponse sous 48 h',
        'Name *': 'Nom *', 'Email *': 'E-mail *', 'Organisation / Festival': 'Organisation / Festival',
        'City & country': 'Ville & pays', 'Event date': "Date de l'événement", 'Type *': 'Type *',
        'Choose…': 'Choisir…', 'Concert / Venue': 'Concert / Salle', 'Private event': 'Événement privé',
        'Press / Interview': 'Presse / Interview', 'Other': 'Autre', 'Message *': 'Message *',
        'Send booking request': 'Envoyer la demande',
        'We only use your details to reply to your request. We never share them.':
            'Vos coordonnées servent uniquement à répondre à votre demande. Nous ne les partageons jamais.',
        'Sending…': 'Envoi…',
        'Thank you! Your request has been sent. We will get back to you soon.': 'Merci ! Votre demande a bien été envoyée. Nous vous répondrons très vite.',
        'Something went wrong. Please email us at daraa.tribes@gmail.com': 'Une erreur est survenue. Écrivez-nous à daraa.tribes@gmail.com',
        'Budget, audience size, set length, anything useful…': 'Budget, jauge, durée du set, toute info utile…',

        // Footer
        '© 2026 Daraa Tribes. All rights reserved.': '© 2026 Daraa Tribes. Tous droits réservés.',

        // Countries (press tiles)
        'Morocco': 'Maroc', 'UK': 'Royaume-Uni', 'Saudi Arabia': 'Arabie saoudite', 'USA': 'États-Unis', 'UAE': 'Émirats arabes unis'
    };

    const COUNTRY = {
        'UK': 'Royaume-Uni', 'United Kingdom': 'Royaume-Uni', 'Germany': 'Allemagne', 'Morocco': 'Maroc',
        'Netherlands': 'Pays-Bas', 'Russia': 'Russie', 'Slovenia': 'Slovénie', 'Italy': 'Italie',
        'Spain': 'Espagne', 'Belgium': 'Belgique', 'Switzerland': 'Suisse', 'Cultural exchange': 'Échange culturel'
    };
    const MONTH = { JAN: 'JANV.', FEB: 'FÉVR.', MAR: 'MARS', APR: 'AVR.', MAY: 'MAI', JUN: 'JUIN', JUL: 'JUIL.', AUG: 'AOÛT', SEP: 'SEPT.', OCT: 'OCT.', NOV: 'NOV.', DEC: 'DÉC.' };
    const MONTH_SHORT = { Jan: 'Janv.', Feb: 'Févr.', Mar: 'Mars', Apr: 'Avr.', May: 'Mai', Jun: 'Juin', Jul: 'Juil.', Aug: 'Août', Sep: 'Sept.', Oct: 'Oct.', Nov: 'Nov.', Dec: 'Déc.' };

    const countries = (s) => s.split(',').map((p) => { const t = p.trim(); return (p.match(/^\s*/)[0]) + (COUNTRY[t] || t); }).join(',');

    function frPattern(t, el) {
        if (!el) return null;
        // Timeline date line: "JUL 24" / "MAR – APR", then the place
        if (el.classList.contains('tl-date')) {
            const dm = t.match(/^(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC) (\d[\d–-]*)$/);
            if (dm) return dm[2] + ' ' + MONTH[dm[1]]; // French order: "24 JUIL."
            if (/^(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)\b/.test(t)) return t.replace(/\b(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)\b/g, (m) => MONTH[m]);
            return countries(t);
        }
        if (el.classList.contains('show-month')) return t.replace(/^(\w{3})/, (m) => MONTH_SHORT[m] || m);
        if (el.classList.contains('show-place')) return t.split('·').map((p) => ' ' + countries(p.trim()) + ' ').join('·').trim();
        if (el.classList.contains('year-meta')) {
            const m = t.match(/^(\d+) shows? · (.*)$/);
            if (m) return m[1] + (m[1] === '1' ? ' concert · ' : ' concerts · ') + countries(m[2]);
        }
        if (el.classList.contains('tl-label--more')) { // " more shows" after the "+N"
            if (/^more shows?$/.test(t)) return t === 'more show' ? 'autre concert' : 'autres concerts';
        }
        if (el.classList.contains('tl-summary')) {
            let m;
            if ((m = t.match(/^(\d+) shows$/))) return m[1] + ' concerts';
            if ((m = t.match(/^(\d+) countries$/))) return m[1] + ' pays';
            if ((m = t.match(/^since (\d+)$/))) return 'depuis ' + m[1];
        }
        return null;
    }

    function translate(en, el, lang) {
        if (lang !== 'fr') return en;
        const t = en.replace(/\s+/g, ' ').trim();
        if (!t) return en;
        const out = FR[t] !== undefined ? FR[t] : frPattern(t, el);
        if (out == null) return en;
        const lead = en.match(/^\s*/)[0], trail = en.match(/\s*$/)[0];
        return lead + out + trail;
    }

    let current = 'en';
    function apply(lang) {
        current = lang;
        document.documentElement.lang = lang;
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode: (n) => n.parentElement && n.parentElement.closest('script,style,.tracklist') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        });
        let n;
        while ((n = walker.nextNode())) {
            if (n.__en === undefined) n.__en = n.nodeValue;
            const next = translate(n.__en, n.parentElement, lang);
            if (n.nodeValue !== next) n.nodeValue = next;
        }
        document.querySelectorAll('[placeholder]').forEach((el) => {
            if (el.__enPh === undefined) el.__enPh = el.getAttribute('placeholder');
            el.setAttribute('placeholder', translate(el.__enPh, el, lang));
        });
        if (document.__enTitle === undefined) document.__enTitle = document.title;
        document.title = lang === 'fr' ? 'Daraa Tribes | Blues du désert & fusion tribale du Maroc' : document.__enTitle;
        document.querySelectorAll('.lang-toggle').forEach((b) => {
            b.textContent = lang === 'fr' ? 'EN' : 'FR';
            b.setAttribute('aria-label', lang === 'fr' ? 'View the site in English' : 'Voir le site en français');
        });
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }

    // For messages created later by other scripts (form status, "Copied", …)
    window.dtT = (en) => translate(en, null, current);
    window.T = window.T || window.dtT; // short name used by the inline scripts in index.html

    function pick() {
        const q = (location.search.match(/[?&]lang=(fr|en)\b/) || [])[1];
        if (q) return q;
        try { const s = localStorage.getItem('dt-lang'); if (s === 'fr' || s === 'en') return s; } catch (e) {}
        return /^fr\b/i.test(navigator.language || '') ? 'fr' : 'en';
    }

    function init() {
        document.querySelectorAll('.lang-toggle').forEach((b) => b.addEventListener('click', () => {
            const next = current === 'fr' ? 'en' : 'fr';
            try { localStorage.setItem('dt-lang', next); } catch (e) {}
            apply(next);
        }));
        const lang = pick();
        if (lang === 'fr') apply('fr'); else apply('en');
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
