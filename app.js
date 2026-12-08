/* ============================================================
   NOSTALGIA.EXE — era data + interactions
   All content is original prose; historical facts link to sources.
   ============================================================ */
'use strict';

const SOURCES = [
  { label: 'CERN — The birth of the Web', url: 'https://home.cern/science/computing/birth-web' },
  { label: 'Wikipedia — History of the World Wide Web', url: 'https://en.wikipedia.org/wiki/History_of_the_World_Wide_Web' },
  { label: 'Internet Live Stats — total number of websites', url: 'https://www.internetlivestats.com/total-number-of-websites/' },
  { label: 'Wikipedia — Banner ad', url: 'https://en.wikipedia.org/wiki/Web_banner' },
  { label: 'Wikipedia — GeoCities', url: 'https://en.wikipedia.org/wiki/GeoCities' },
  { label: 'Wikipedia — AOL', url: 'https://en.wikipedia.org/wiki/AOL' },
  { label: 'Wikipedia — 56k modem', url: 'https://en.wikipedia.org/wiki/56k_modem' },
  { label: 'Wikipedia — Webring', url: 'https://en.wikipedia.org/wiki/Webring' },
  { label: 'Wikipedia — Wikipedia', url: 'https://en.wikipedia.org/wiki/Wikipedia' },
  { label: 'Wikipedia — Napster', url: 'https://en.wikipedia.org/wiki/Napster' },
  { label: 'Wikipedia — Internet Explorer 6', url: 'https://en.wikipedia.org/wiki/Internet_Explorer_6' },
  { label: 'Wikipedia — iPod (1st generation)', url: 'https://en.wikipedia.org/wiki/IPod_(1st_generation)' },
  { label: 'Wikipedia — Facebook', url: 'https://en.wikipedia.org/wiki/Facebook' },
  { label: 'Wikipedia — Numa Numa (video)', url: 'https://en.wikipedia.org/wiki/Numa_Numa_(video)' },
  { label: 'Wikipedia — Firefox 1.0', url: 'https://en.wikipedia.org/wiki/Firefox_1.0' },
  { label: 'Wikipedia — Google IPO', url: 'https://en.wikipedia.org/wiki/Google_IPO' },
  { label: 'Wikipedia — Myspace', url: 'https://en.wikipedia.org/wiki/Myspace' },
  { label: 'Wikipedia — iPhone (1st generation)', url: 'https://en.wikipedia.org/wiki/IPhone_(1st_generation)' },
  { label: 'Wikipedia — YouTube', url: 'https://en.wikipedia.org/wiki/YouTube' },
  { label: 'Wikipedia — Charlie Bit My Finger', url: 'https://en.wikipedia.org/wiki/Charlie_Bit_My_Finger' },
  { label: 'Wikipedia — Twitter', url: 'https://en.wikipedia.org/wiki/Twitter' },
  { label: 'Wikipedia — Nyan Cat', url: 'https://en.wikipedia.org/wiki/Nyan_Cat' },
  { label: 'Wikipedia — Rebecca Black / Friday', url: 'https://en.wikipedia.org/wiki/Rebecca_Black' },
  { label: 'Wikipedia — Snapchat', url: 'https://en.wikipedia.org/wiki/Snapchat' },
  { label: 'Wikipedia — Tumblr', url: 'https://en.wikipedia.org/wiki/Tumblr' },
  { label: 'Wikipedia — Pokémon Go', url: 'https://en.wikipedia.org/wiki/Pok%C3%A9mon_Go' },
  { label: 'Wikipedia — Vine', url: 'https://en.wikipedia.org/wiki/Vine_(service)' },
  { label: 'ITU — ICT Facts and Figures 2016', url: 'https://www.itu.int/en/ITU-D/Statistics/Documents/facts/ICTFactsFigures2016.pdf' },
  { label: 'Wikipedia — Damn Daniel', url: 'https://en.wikipedia.org/wiki/Damn_Daniel' },
  { label: 'Wayback Machine — browse any old site', url: 'https://web.archive.org/' }
];

const CHROME = {
  1994: `
  <div class="browser">
    <div class="chrome">
      <div class="chrome-title">NCSA Mosaic — [Welcome to my Home Page]<span class="win-btns"><i></i><i></i><i></i></span></div>
      <div class="chrome-menu"><span>File</span><span>Edit</span><span>View</span><span>Go</span><span>Bookmarks</span><span>Options</span><span>Directory</span><span>Help</span></div>
      <div class="chrome-tools"><span class="tool">◀ Back</span><span class="tool">▶ Forward</span><span class="tool">⌂ Home</span><span class="tool">Reload</span><span class="tool">Open...</span><span class="tool">Find</span></div>
      <div class="chrome-addr"><span>URL:</span><span class="field">http://www-personal.umich.edu/~dana/home.html</span></div>
    </div>
    <div class="page">
      <div class="globe-wrap"><div class="globe"></div>THE WORLD WIDE WEB<br>est. 1989</div>
      <h1>Welcome to My Home Page!</h1>
      <div class="sub">A personal node on the World Wide Web</div>
      <hr>
      <p><b>Hello, visitor!</b> My name is Dana. I am a graduate student in physics, and this is my corner of cyberspace. I built it by hand with HTML, a text editor, and a 14.4k modem that makes noises like a robot being tickled.</p>
      <p>There is no algorithm here. You found this page because somebody linked to it, or because you typed the address from a magazine. Either way: welcome.</p>
      <h2>What's New</h2>
      <ul>
        <li><span class="new">NEW</span> The Mosaic browser now runs on Windows and Macintosh. It can display <i>inline images</i>!</li>
        <li><span class="new">NEW</span> <a href="#">Yahoo!</a> — a hand-maintained guide to the Web. Bookmark it before it grows too big.</li>
        <li>The first banner advertisement appeared on HotWired this month. It is 468×60 pixels and it is for AT&amp;T.</li>
        <li>My officemate has a 28.8k modem. We are all very jealous.</li>
      </ul>
      <h2>Cool Links</h2>
      <ul>
        <li><a href="#">CERN — The World Wide Web project</a> — where this whole thing started.</li>
        <li><a href="#">NCSA Mosaic Home Page</a> — the browser that made the Web look like something.</li>
        <li><a href="#">The WWW Virtual Library</a> — an actual library, curated by humans.</li>
        <li><a href="#">Global Network Navigator</a> — a magazine that lives inside a browser. Wild.</li>
        <li><a href="#">My friend Erik's page about bicycles</a> — last updated in August. Probably still true.</li>
      </ul>
      <h2>About This Page</h2>
      <p>Hand-coded in HTML 2.0. No frames, no JavaScript, no cookies. Best viewed with NCSA Mosaic at 640×480 on a monitor that weighs more than a cat.</p>
      <div class="mail">Questions? Comments? Send mail to: <a href="#">dana@student.umich.edu</a></div>
      <div class="webring">[ <a href="#">← Previous site</a> | <a href="#">Random site</a> | <a href="#">Next site →</a> ] &nbsp; <b>The Personal Science WebRing</b></div>
      <div class="foot">This page last updated 12 October 1994 · <a href="#">Sign my guestbook</a> · Made for POIDH #1585</div>
    </div>
  </div>`,

  1997: `
  <div class="browser">
    <div class="chrome">
      <div class="chrome-title">Netscape Navigator — Krystal's Neon Page<span class="win-btns"><i></i><i></i><i></i></span></div>
      <div class="chrome-menu"><span>File</span><span>Edit</span><span>View</span><span>Go</span><span>Bookmarks</span><span>Options</span><span>Directory</span><span>Window</span><span>Help</span></div>
      <div class="chrome-tools"><span class="tool">◀ Back</span><span class="tool">▶ Forward</span><span class="tool">⌂ Home</span><span class="tool">Reload</span><span class="tool">Images</span><span class="tool">Open</span><span class="tool">Print</span><span class="tool">Find</span><span class="tool">Stop</span></div>
      <div class="chrome-addr"><span>Location:</span><span class="field">http://www.geocities.com/SunsetStrip/4821/index.html</span></div>
    </div>
    <div class="page">
      <h1>☆ WELCOME TO KRYSTAL'S NEON PAGE ☆</h1>
      <div class="marquee"><span>★ Best viewed in Netscape Navigator 3.0 at 800×600 ★ You are my favorite visitor ★ Sign my guestbook before you leave! ★</span></div>
      <div class="construction"><span>🚧 UNDER CONSTRUCTION 🚧</span></div>
      <p class="blink" style="color:#ffff00;font-size:12px">♥ Thanks for visiting my little piece of the web ♥</p>
      <div>You are visitor number</div>
      <div class="counter"><b>0</b><b>0</b><b>0</b><b>0</b><b>4</b><b>2</b></div>
      <div class="panel">
        <h2>~ About Me ~</h2>
        <p><b>Name:</b> Krystal &nbsp; <b>Age:</b> 17 &nbsp; <b>Location:</b> California</p>
        <p><b>Loves:</b> The X-Files, Titanic, Spice Girls, my cat Mr. Waffles, HTML, and boys who can drive stick.</p>
        <p><b>Hates:</b> slow modems,posers, and when the phone line is busy.</p>
        <p><b>Quote:</b> "The truth is out there."</p>
      </div>
      <div class="panel">
        <h2>~ My WebRing ~</h2>
        <p>This site is part of the <b>Teen Queens of Cyberspace</b> webring.</p>
        <p>[ <a href="#">&lt;&lt; prev</a> | <a href="#">random</a> | <a href="#">next &gt;&gt;</a> ]</p>
      </div>
      <div class="gb">
        <b style="color:#ffff00">📖 Sign My Guestbook!</b>
        <div class="gb-row"><input placeholder="your name"><input placeholder="your URL (optional)"></div>
        <div class="gb-row"><input placeholder="your message..."><button data-action="focus-guest">Sign it!</button></div>
        <div style="font-size:10px;color:#9f9;margin-top:6px">Last 3 signers: <b>Sk8erBoi</b>, <b>~*StArLiTe*~</b>, <b>webmaster</b></div>
      </div>
      <div class="awards">
        <div class="award">★ COOL SITE<br>OF THE DAY ★</div>
        <div class="award">NETSCAPE<br>NOW! 3.0</div>
        <div class="award">MADE ON A<br>MACINTOSH</div>
        <div class="award">HTML 3.2<br>VALID</div>
      </div>
      <div class="tiny-web">© 1997 Krystal · This page is a labor of love · <a href="#">Email me</a> · Made for POIDH #1585</div>
    </div>
  </div>`,

  2001: `
  <div class="browser">
    <div class="chrome">
      <div class="chrome-title">Yahoo! — The best of the Web<span class="win-btns"><i></i><i></i><i></i></span></div>
      <div class="chrome-menu"><span>File</span><span>Edit</span><span>View</span><span>Favorites</span><span>Tools</span><span>Help</span></div>
      <div class="chrome-tools"><span class="tool">◀ Back</span><span class="tool">▶</span><span class="tool">⛔ Stop</span><span class="tool">⟳ Refresh</span><span class="tool">⌂ Home</span><span class="tool">Search</span><span class="tool">Favorites</span><span class="tool">History</span><span class="tool">Mail</span></div>
      <div class="chrome-addr"><span>Address</span><span class="field">http://www.yahoo.com/</span><span class="tool">Go</span></div>
    </div>
    <div class="page">
      <div class="top"><div class="logo">Yahoo!<em>.</em></div><div class="topnav"><span><b>Mail</b></span><span>My Yahoo!</span><span>Sign In</span><span>Help</span></div></div>
      <div class="search"><b style="font-size:10px">Search the Web:</b><input value="napster alternatives"><button>Search</button><span style="font-size:9px;color:#555">advanced search</span></div>
      <div class="ticker"><span>NASDAQ 1,928.68 ▼ 1.2%</span><span>DOW 9,605.51 ▼ 0.8%</span><span>Napster users: 26.4M</span><span>Weather: Sunny 72°F</span><span>Hot: iPod review</span></div>
      <div class="ad"><b>PUNCH THE MONKEY — WIN $20!</b><span>CLICK HERE ➜</span></div>
      <div class="cols">
        <div class="col"><h3>Today's Headlines</h3><ul>
          <li><a href="#">Wikipedia launches free encyclopedia</a><div class="desc">Anyone can edit it. That will surely never be a problem.</div></li>
          <li><a href="#">Napster ordered to filter copyrighted songs</a><div class="desc">26 million users wonder what happens next.</div></li>
          <li><a href="#">Internet Explorer 6 ships with Windows XP</a><div class="desc">A browser for the next five years, whether you like it or not.</div></li>
          <li><a href="#">Apple unveils the iPod</a><div class="desc">1,000 songs. In your pocket. $399.</div></li>
        </ul></div>
        <div class="col"><h3 class="alt">Cool Sites</h3><ul>
          <li><a href="#">Google</a> <span class="desc">— just a search box. Very fast.</span></li>
          <li><a href="#">Wikipedia</a> <span class="desc">— the encyclopedia anyone can edit.</span></li>
          <li><a href="#">Newgrounds</a> <span class="desc">— flash cartoons and questionable humor.</span></li>
          <li><a href="#">Homestar Runner</a> <span class="desc">— a cartoon site. Strong Bad checks email.</span></li>
          <li><a href="#">eBay</a> <span class="desc">— bid on other people's stuff.</span></li>
          <li><a href="#">Ask Jeeves</a> <span class="desc">— ask a question in plain English.</span></li>
        </ul></div>
        <div class="col"><h3>Services</h3><ul>
          <li><a href="#">Free Yahoo! Mail</a><div class="desc">6 MB of storage!</div></li>
          <li><a href="#">Yahoo! Messenger</a><div class="desc">Chat with friends. BRB.</div></li>
          <li><a href="#">GeoCities</a><div class="desc">Build your own homepage.</div></li>
          <li><a href="#">Personals</a><div class="desc">Find someone.</div></li>
          <li><a href="#">Downloads</a><div class="desc">Winamp, ICQ, Napster…</div></li>
        </ul></div>
      </div>
      <div class="popup" id="popup2001">
        <div class="popup-title">Microsoft Internet Explorer<button data-action="close-popup" aria-label="Close popup">✕</button></div>
        <div class="popup-body"><p style="font-size:19px">🎉</p><b>CONGRATULATIONS!</b><p>You are today's <u>lucky visitor</u>! Click OK to claim your <b>FREE iMac</b>.</p><p style="font-size:9px;color:#666">(Offer void where prohibited. Especially here.)</p><button style="font-size:10px;padding:2px 12px" data-action="close-popup">OK</button></div>
      </div>
      <div class="aim">
        <div class="aim-head"><span>Buddy List</span><span style="font-weight:400">—</span></div>
        <div class="aim-body">
          <div>🟢 SmarterChild</div>
          <div>🟢 xXskaterXx</div>
          <div class="away">🟡 sk8rgrl — "brb dinner"</div>
          <div>🟢 DaftPunkFan01</div>
        </div>
      </div>
      <div class="foot">Copyright © 2001 Yahoo! Inc. All rights reserved. · <a href="#">Privacy Policy</a> · <a href="#">Terms of Service</a> · Made for POIDH #1585</div>
    </div>
  </div>`,

  2004: `
  <div class="browser">
    <div class="chrome">
      <div class="chrome-title">MySpace.com — a place for friends<span class="win-btns"><i></i><i></i><i></i></span></div>
      <div class="chrome-menu"><span>File</span><span>Edit</span><span>View</span><span>Favorites</span><span>Tools</span><span>Help</span></div>
      <div class="chrome-tools"><span class="tool">◀ Back</span><span class="tool">▶</span><span class="tool">⟳ Refresh</span><span class="tool">⌂ Home</span><span class="tool">Search</span><span class="tool">Favorites</span></div>
      <div class="chrome-addr"><span>Address</span><span class="field">http://www.myspace.com/krystal_neon</span><span class="tool">Go</span></div>
    </div>
    <div class="page">
      <div class="ms-top"><div class="ms-logo">my<span>space</span>.com</div><div class="ms-nav"><span><b>Home</b></span><span>Browse</span><span>Search</span><span>Invite</span><span>Film</span><span>Mail</span><span>Blog</span></div></div>
      <div class="ms-body">
        <div>
          <div class="profile">
            <div class="profile-top">
              <div class="avatar">😎</div>
              <div>
                <h1>Krystal</h1>
                <div class="handle">"krystal_neon" · Online Now</div>
                <div class="stats">Male&nbsp; 17&nbsp; California<br>Last Login: 8/14/2004<br>Friends: <b>247</b> · Profile Views: <b>1,204</b></div>
              </div>
            </div>
            <div class="glitter">~*~ WeLcOmE 2 My PrOfIlE ~*~</div>
            <div class="blurb"><b>About me:</b> I'm just a girl who loves concerts, My Chemical Romance, and my friends. Don't be a stranger — leave me a comment!! ♥</div>
            <div class="blurb"><b>Who I'd like to meet:</b> Anyone who isn't a poser. Also Gerard Way.</div>
            <div class="top8-label">Krystal's Top 8</div>
            <div class="top8">
              <div class="friend"><div class="fa">😎</div>Tom</div>
              <div class="friend"><div class="fa">💁</div>Jessica</div>
              <div class="friend"><div class="fa">🎸</div>Ashley</div>
              <div class="friend"><div class="fa">🛹</div>Mike</div>
              <div class="friend"><div class="fa">🌸</div>Sarah</div>
              <div class="friend"><div class="fa">🎮</div>Chris</div>
              <div class="friend"><div class="fa">💿</div>Amanda</div>
              <div class="friend"><div class="fa">🤘</div>Dave</div>
            </div>
            <div class="comments">
              <div class="comment"><b>xXx_skatergrl_xXx</b> · 8/12/2004 9:41 PM<br>OMG your layout is so cute!! teach me how to do the glitter text plz</div>
              <div class="comment"><b>Mike</b> · 8/13/2004 4:02 PM<br>hit me up on AIM later. did you see the new MCR video??</div>
              <div class="comment"><b>Tom</b> · 8/14/2004 11:11 AM<br>Thanks for the add! Welcome to MySpace. :)</div>
            </div>
          </div>
        </div>
        <div class="side">
          <div class="mood"><b>Mood:</b> 🤘 excited<br><b>Music:</b> My Chemical Romance<br><b>Zodiac:</b> Leo<br><b>Here for:</b> friends, bands</div>
          <div class="player"><b>🎵 Now Playing</b><br>My Chemical Romance<br>"I'm Not Okay (I Promise)"<div class="bar"><i></i></div><div class="ctrl"><span>⏮</span><span>▶</span><span>⏭</span><span style="margin-left:auto">🔊</span></div></div>
          <div class="ad">FREE RINGTONES!!<br>TEXT "NEON" TO 55555<br><span style="font-size:8px">standard rates apply</span></div>
        </div>
      </div>
    </div>
  </div>`,

  2007: `
  <div class="browser">
    <div class="chrome">
      <div class="chrome-tabs"><span class="tab on">Charlie Bit My Finger - Again ! - YouTube</span><span class="tab">New Tab</span></div>
      <div class="chrome-addr"><span>⟵</span><span>⟶</span><span>⟳</span><span class="field">http://www.youtube.com/watch?v=_OBlgSz8sSM</span></div>
    </div>
    <div class="page">
      <div class="yt-top"><div class="yt-logo">You<b>Tube</b></div><div class="yt-search"><input value="charlie bit my finger"><button>Search</button></div><div style="font-size:9px;color:#666">Sign In · Help</div></div>
      <div class="yt-nav"><span><b>Home</b></span><span>Videos</span><span>Categories</span><span>Channels</span><span>Community</span><span>Upload</span><span style="margin-left:auto">Broadcast Yourself™</span></div>
      <div class="yt-body">
        <div>
          <div class="video">
            <div class="scene"></div>
            <div class="yt-brand">YouTube</div>
            <button class="play" data-action="play" aria-label="Play video">▶</button>
            <div class="caption">Charlie Bit My Finger - Again !</div>
          </div>
          <div class="vtitle">Charlie Bit My Finger - Again !</div>
          <div class="vmeta"><span>Added May 22, 2007</span><span>From HDCYT</span><span class="rating">★★★★☆</span><span>1,284,392 views</span><span>Rate: ★ ★ ★ ★ ★</span></div>
          <div class="vdesc"><b>Description:</b> Charlie bit my finger... and it really hurt! Harry and Charlie were just playing around. This is the "again" version because the first one was so popular. Thanks for watching! <a href="#">(more)</a></div>
          <div class="comments">
            <h3>Text Comments (3,204)</h3>
            <div class="comment"><div class="cavatar"></div><div><b>sk8erboi2007</b> <span class="when">1 day ago</span><br>LOL the way he says "Charlie bit me" gets me every time 😂</div></div>
            <div class="comment"><div class="cavatar b"></div><div><b>memelord</b> <span class="when">2 days ago</span><br>this is going to be the most viewed video on the internet. calling it now</div></div>
            <div class="comment"><div class="cavatar c"></div><div><b>harry_fan_07</b> <span class="when">3 days ago</span><br>charlie is the original influencer tbh</div></div>
          </div>
        </div>
        <div class="yt-side">
          <h3>Related Videos</h3>
          <div class="rel"><div class="thumb">💃</div><div><b>Evolution of Dance</b><span>56,102,441 views</span></div></div>
          <div class="rel"><div class="thumb b">🐱</div><div><b>Keyboard Cat</b><span>8,221,004 views</span></div></div>
          <div class="rel"><div class="thumb c">🎵</div><div><b>Numa Numa</b><span>34,809,221 views</span></div></div>
          <div class="rel"><div class="thumb">🕺</div><div><b>Rickroll (Never Gonna Give You Up)</b><span>12,004,002 views</span></div></div>
          <div class="rel"><div class="thumb b">😱</div><div><b>Dramatic Chipmunk</b><span>5,208,112 views</span></div></div>
          <div style="font-size:8px;color:#999;margin-top:8px">© 2007 YouTube, LLC · <a href="#">Terms</a> · <a href="#">Privacy</a> · Made for POIDH #1585</div>
        </div>
      </div>
    </div>
  </div>`,

  2011: `
  <div class="browser">
    <div class="chrome">
      <div class="chrome-tabs"><span class="tab on">tumblr.</span><span class="tab">nyan cat - YouTube</span><span class="tab">Facebook</span></div>
      <div class="chrome-addr"><span>⟵</span><span>⟶</span><span>⟳</span><span class="field">http://www.tumblr.com/dashboard</span></div>
    </div>
    <div class="page">
      <div class="tb-top"><div class="tb-logo">tumblr.</div><div class="tb-nav"><span><b>Dashboard</b></span><span>Posts</span><span>Messages</span><span>Explore</span><span>Settings</span></div></div>
      <div class="dash">
        <div class="post">
          <div class="post-head"><div class="pavatar"></div><b>pizza-is-my-boyfriend</b><span>· reblogged from catseatpizza</span></div>
          <div class="post-body">
            <h2>what is air</h2>
            <p>like…… what even is it. i breathe it every day and i still don't understand it. anyway goodnight</p>
            <p style="font-size:11px;color:#8a9bb0">#what is air #late night thoughts #i am a small weird animal</p>
          </div>
          <div class="notes"><b>25,418 notes</b> · 4,201 reblogs · 12,884 likes</div>
          <div class="post-foot"><span>♥ 12,884</span><span>↻ 4,201</span><span>💬 302</span><span style="margin-left:auto">3 hours ago</span></div>
        </div>
        <div class="post">
          <div class="post-head"><div class="pavatar" style="background:linear-gradient(135deg,#5df3c0,#0ea5e9)"></div><b>rainbowcat</b><span>· nyan nyan nyan</span></div>
          <div class="post-body">
            <div class="nyan"><div class="trail"></div><div class="cat"></div></div>
            <p><b>nyan cat</b> — 3:37 of pure rainbow. i have watched this 47 times. i am not okay.</p>
            <p style="font-size:11px;color:#8a9bb0">#nyan cat #2011 #childhood #internet history</p>
          </div>
          <div class="notes"><b>91,502 notes</b> · 22,115 reblogs · 54,004 likes</div>
          <div class="post-foot"><span>♥ 54,004</span><span>↻ 22,115</span><span>💬 1,920</span><span style="margin-left:auto">6 hours ago</span></div>
        </div>
        <div class="post">
          <div class="post-head"><div class="pavatar" style="background:linear-gradient(135deg,#ffd7a1,#ff8fa3)"></div><b>skeleton-warfare</b><span>· reblogged from president-shoelaces</span></div>
          <div class="post-body">
            <h2>I like your shoelaces</h2>
            <p>thanks, I stole them from the president.</p>
            <p style="font-size:11px;color:#8a9bb0">#classic tumblr #i like your shoelaces #thanks i stole them from the president</p>
          </div>
          <div class="notes"><b>48,112 notes</b> · 19,004 reblogs · 27,880 likes</div>
          <div class="post-foot"><span>♥ 27,880</span><span>↻ 19,004</span><span>💬 611</span><span style="margin-left:auto">9 hours ago</span></div>
        </div>
        <div class="post">
          <div class="post-head"><div class="pavatar" style="background:linear-gradient(135deg,#a1d4ff,#8f9bff)"></div><b>wifi-feelings</b><span>· photo</span></div>
          <div class="post-body">
            <div style="height:96px;border-radius:2px;background:linear-gradient(120deg,#ffd7a1,#ff8fa3 40%,#a78bfa 70%,#38bdf8);margin-bottom:7px;display:flex;align-items:center;justify-content:center;color:#fff;font-family:'Helvetica Neue',Arial,sans-serif;font-size:10px;text-shadow:0 1px 3px rgba(0,0,0,.35)">when the wifi finally works</div>
            <p>and you just sit there like…. hello old friend</p>
          </div>
          <div class="notes"><b>4,012 notes</b> · 1,204 reblogs · 2,808 likes</div>
          <div class="post-foot"><span>♥ 2,808</span><span>↻ 1,204</span><span>💬 88</span><span style="margin-left:auto">12 hours ago</span></div>
        </div>
        <div class="tb-foot">tumblr. © 2011 · Made for POIDH #1585</div>
      </div>
    </div>
  </div>`,

  2016: `
  <div class="browser">
    <div class="chrome">
      <div class="chrome-tabs"><span class="tab on">Instagram</span><span class="tab">Pokémon GO</span><span class="tab">Group chat (12)</span></div>
      <div class="chrome-addr"><span>⟵</span><span>⟶</span><span>⟳</span><span class="field">https://www.instagram.com/</span></div>
    </div>
    <div class="page">
      <div class="phone">
        <div class="statusbar"><span>9:41</span><span class="dots">●●●● LTE ▮</span></div>
        <div class="ig-top"><span class="ig-logo">Instagram</span><span class="sp">＋ &nbsp; ♡ &nbsp; ✈</span></div>
        <div class="stories">
          <div class="story"><div class="ring"><i></i></div>your story</div>
          <div class="story"><div class="ring"><i></i></div>damn daniel</div>
          <div class="story"><div class="ring"><i></i></div>pokemon</div>
          <div class="story"><div class="ring"><i></i></div>vine</div>
          <div class="story"><div class="ring"><i></i></div>memes</div>
        </div>
        <div class="ig-post">
          <div class="ig-head"><div class="pa"></div><b>internet.archive</b><span>•••</span></div>
          <div class="photo"></div>
          <div class="ig-actions"><span class="heart" data-action="like-2016">♡</span><span>💬</span><span>➤</span><span style="margin-left:auto">🔖</span></div>
          <div class="ig-likes"><span id="likes2016">12,483</span> likes</div>
          <div class="ig-cap"><b>internet.archive</b> found a gym at the park. the year is 2016 and everyone is walking into traffic looking at their phones. <span class="tag">#PokemonGO #2016 #neverforget</span></div>
          <div class="ig-cap" style="color:#999;font-size:7px">View all 328 comments · 2 hours ago</div>
        </div>
        <div class="go-card">
          <div class="go-map"></div>
          <div><b>Pokémon GO · July 2016</b><span>500M+ downloads in two months. The servers were on fire. We went outside anyway.</span></div>
        </div>
        <div class="ig-post">
          <div class="ig-head"><div class="pa" style="background:linear-gradient(135deg,#a1d4ff,#8f9bff)"></div><b>groupchat</b><span>12:04</span></div>
          <div class="ig-cap" style="padding:8px 10px"><b>mom</b>: did you see the mannequin challenge<br><b>me</b>: we're literally doing it right now<br><b>mom</b>: ok I'll freeze<br><b>me</b>: MOM</div>
          <div class="ig-actions" style="padding-top:0"><span class="heart" data-action="like-2016b">♡</span><span>💬</span><span>➤</span><span style="margin-left:auto">🔖</span></div>
          <div class="ig-likes"><span id="likes2016b">8,201</span> likes</div>
        </div>
        <div class="tabbar"><span>⌂</span><span>🔍</span><span>＋</span><span>♡</span><span>👤</span></div>
      </div>
    </div>
  </div>`
};

const ERAS = [
  {
    year: 1994,
    title: 'The research page',
    tag: '1994 · the research page',
    browser: 'NCSA Mosaic 2.0',
    conn: '14.4 kbps',
    sub: 'Before the gold rush, the web was a pile of hand-written pages, a globe icon, and a very patient modem.',
    facts: [
      'By mid-1994 there were about <b>2,738 websites</b> in the world — up from a single page at CERN in 1991. <a href="https://www.internetlivestats.com/total-number-of-websites/" target="_blank" rel="noopener">[source]</a>',
      'CERN released the Web software <b>royalty-free</b> in 1993, so anyone with a server could join. <a href="https://home.cern/science/computing/birth-web" target="_blank" rel="noopener">[source]</a>',
      'The first clickable banner ad — AT&amp;T on HotWired — ran in <b>October 1994</b>. It was 468×60 pixels and it worked. <a href="https://en.wikipedia.org/wiki/Web_banner" target="_blank" rel="noopener">[source]</a>',
      'Most home connections ran at <b>14.4 kbps</b>; a single photograph could take a minute to appear, line by line. <a href="https://en.wikipedia.org/wiki/History_of_the_World_Wide_Web" target="_blank" rel="noopener">[source]</a>'
    ],
    sites: ['CERN', 'NCSA Mosaic', 'Yahoo!', 'WWW Virtual Library', 'GNN'],
    memes: ['Welcome to my homepage', 'Under construction', 'Best viewed in…', 'NEW! badges'],
    games: ['Solitaire', 'DOOM', 'Tetris', 'SimCity 2000'],
    sound: ['14.4k handshake', 'WAV files', 'MIDI', 'CD-ROM drives']
  },
  {
    year: 1997,
    title: 'The personal homepage',
    tag: '1997 · the homepage',
    browser: 'Netscape Navigator 3.0',
    conn: '56.0 kbps',
    sub: 'Personal homepages, MIDI files, and a hit counter that felt like a trophy. The web was something you built, not something you scrolled.',
    facts: [
      'GeoCities let anyone claim a “neighborhood” and hand-build a homepage. Yahoo bought it for <b>$3.57 billion</b> in 1999. <a href="https://en.wikipedia.org/wiki/GeoCities" target="_blank" rel="noopener">[source]</a>',
      '<b>“You’ve got mail”</b> became a national catchphrase — and then a 1998 Tom Hanks movie. <a href="https://en.wikipedia.org/wiki/AOL" target="_blank" rel="noopener">[source]</a>',
      'The <b>56k modem</b> standard (V.90) arrived in 1998. Before that, 33.6k was considered fast. <a href="https://en.wikipedia.org/wiki/56k_modem" target="_blank" rel="noopener">[source]</a>',
      '<b>Webrings</b> were the recommendation algorithm: a footer of links that chained sites into little communities. <a href="https://en.wikipedia.org/wiki/Webring" target="_blank" rel="noopener">[source]</a>'
    ],
    sites: ['GeoCities', 'AOL', 'Angelfire', 'AltaVista', 'Excite'],
    memes: ['Dancing Baby', 'Hamster Dance', 'Under-construction GIF', 'You’ve got mail'],
    games: ['Minesweeper', 'Tamagotchi', 'Pokémon Red/Blue', 'GoldenEye 007'],
    sound: ['MIDI files', 'Spice Girls', 'Radiohead — OK Computer', 'Dial-up screech']
  },
  {
    year: 2001,
    title: 'The portal era',
    tag: '2001 · the portal',
    browser: 'Internet Explorer 6',
    conn: '1.5 Mbps DSL',
    sub: 'Portals, pop-ups, and the first draft of the modern internet. Everything wanted to be your homepage — and your email, chat, and news, too.',
    facts: [
      '<b>Wikipedia</b> launched on January 15, 2001. Anyone could edit it — which was either the point or the problem. <a href="https://en.wikipedia.org/wiki/Wikipedia" target="_blank" rel="noopener">[source]</a>',
      '<b>Napster</b> peaked at 26.4 million users in February 2001 before a court order forced it to filter songs. <a href="https://en.wikipedia.org/wiki/Napster" target="_blank" rel="noopener">[source]</a>',
      '<b>Internet Explorer 6</b> shipped in August 2001 and would dominate browsers for years. <a href="https://en.wikipedia.org/wiki/Internet_Explorer_6" target="_blank" rel="noopener">[source]</a>',
      'The first <b>iPod</b> went on sale in October 2001: 1,000 songs in your pocket for $399. <a href="https://en.wikipedia.org/wiki/IPod_(1st_generation)" target="_blank" rel="noopener">[source]</a>'
    ],
    sites: ['Yahoo!', 'Google', 'Wikipedia', 'Newgrounds', 'Homestar Runner'],
    memes: ['All Your Base', 'Badger Badger', 'Zombo.com', 'Dancing Hamster'],
    games: ['Snake', 'Counter-Strike', 'The Sims', 'Neopets'],
    sound: ['Eminem', 'Daft Punk — Discovery', 'Windows XP startup', 'ICQ “uh-oh!”']
  },
  {
    year: 2004,
    title: 'The social network',
    tag: '2004 · the profile',
    browser: 'Internet Explorer 6',
    conn: '3.0 Mbps cable',
    sub: 'Social networks arrived with a Top 8, an autoplay song, and a comments section that could end friendships.',
    facts: [
      '<b>Facebook</b> launched at Harvard on February 4, 2004 as “TheFacebook”. It was invite-only and very beige. <a href="https://en.wikipedia.org/wiki/Facebook" target="_blank" rel="noopener">[source]</a>',
      '<b>“Numa Numa”</b> was uploaded in December 2004 and became one of the first viral lip-sync videos. <a href="https://en.wikipedia.org/wiki/Numa_Numa_(video)" target="_blank" rel="noopener">[source]</a>',
      '<b>Firefox 1.0</b> launched in November 2004 as a scrappy challenge to Internet Explorer. <a href="https://en.wikipedia.org/wiki/Firefox_1.0" target="_blank" rel="noopener">[source]</a>',
      'Google went public in August 2004, raising <b>$1.67 billion</b>. The search box was now a business. <a href="https://en.wikipedia.org/wiki/Google_IPO" target="_blank" rel="noopener">[source]</a>',
      '<b>MySpace</b> launched in 2003 and became the most-visited social site by 2006. <a href="https://en.wikipedia.org/wiki/Myspace" target="_blank" rel="noopener">[source]</a>'
    ],
    sites: ['MySpace', 'Facebook', 'Flickr', 'Digg', 'LiveJournal'],
    memes: ['Numa Numa', 'Chuck Norris facts', 'Lolcats', 'O RLY?'],
    games: ['World of Warcraft', 'Halo 2', 'GTA: San Andreas', 'Guitar Hero'],
    sound: ['MCR', 'Usher — Yeah!', 'The Killers', 'iPod ads']
  },
  {
    year: 2007,
    title: 'The video web',
    tag: '2007 · the video',
    browser: 'Safari 3',
    conn: '8.0 Mbps',
    sub: 'Broadband, a video site, and a phone that put the whole web in your pocket. The browser stopped being a place you went.',
    facts: [
      'The <b>iPhone</b> was announced on January 9, 2007 and went on sale June 29, 2007. <a href="https://en.wikipedia.org/wiki/IPhone_(1st_generation)" target="_blank" rel="noopener">[source]</a>',
      'Google bought <b>YouTube</b> in October 2006 for $1.65 billion in stock. <a href="https://en.wikipedia.org/wiki/YouTube" target="_blank" rel="noopener">[source]</a>',
      '<b>“Charlie Bit My Finger”</b> was uploaded May 22, 2007 and became one of the most-viewed videos on the internet. <a href="https://en.wikipedia.org/wiki/Charlie_Bit_My_Finger" target="_blank" rel="noopener">[source]</a>',
      '<b>Twitter</b> broke out at South by Southwest in March 2007 — tweets hit 60,000 per day during the conference. <a href="https://en.wikipedia.org/wiki/Twitter" target="_blank" rel="noopener">[source]</a>'
    ],
    sites: ['YouTube', 'Facebook', 'Twitter', 'Reddit', 'StumbleUpon'],
    memes: ['Charlie bit my finger', 'Keyboard Cat', 'Rickroll', 'Dramatic Chipmunk'],
    games: ['Wii Sports', 'Portal', 'Rock Band', 'Halo 3'],
    sound: ['Rihanna — Umbrella', 'Soulja Boy', 'iPhone ringtone', 'LCD Soundsystem']
  },
  {
    year: 2011,
    title: 'The dashboard',
    tag: '2011 · the dashboard',
    browser: 'Chrome 12',
    conn: '12 Mbps',
    sub: 'The dashboard decade: reblogs, rainbow cats, rage comics, and six-second loops. The feed became a place to live.',
    facts: [
      '<b>Nyan Cat</b> was uploaded to YouTube in April 2011 and looped into an internet obsession. <a href="https://en.wikipedia.org/wiki/Nyan_Cat" target="_blank" rel="noopener">[source]</a>',
      '<b>Rebecca Black’s “Friday”</b> was released in March 2011 and became a viral hate-watch phenomenon. <a href="https://en.wikipedia.org/wiki/Rebecca_Black" target="_blank" rel="noopener">[source]</a>',
      '<b>Snapchat</b> launched in September 2011 — messages that disappeared, which sounded like a gimmick. <a href="https://en.wikipedia.org/wiki/Snapchat" target="_blank" rel="noopener">[source]</a>',
      '<b>Tumblr’s</b> dashboard culture — reblogs, “notes”, and endless scrolling — defined a whole aesthetic. <a href="https://en.wikipedia.org/wiki/Tumblr" target="_blank" rel="noopener">[source]</a>'
    ],
    sites: ['Tumblr', 'Twitter', 'Reddit', 'Instagram', '4chan'],
    memes: ['Nyan Cat', 'Rage comics', 'Planking', 'What is air'],
    games: ['Minecraft', 'Angry Birds', 'Skyrim', 'Portal 2'],
    sound: ['LMFAO', 'Adele — 21', 'Gotye — Somebody That I Used to Know', 'Skrillex']
  },
  {
    year: 2016,
    title: 'The feed',
    tag: '2016 · the feed',
    browser: 'Mobile Safari',
    conn: '4G LTE',
    sub: 'The feed ate the web. The phone became the internet, the group chat became the news, and everyone walked into traffic playing Pokémon.',
    facts: [
      '<b>Pokémon GO</b> launched July 6, 2016 and passed 500 million downloads within two months. <a href="https://en.wikipedia.org/wiki/Pok%C3%A9mon_Go" target="_blank" rel="noopener">[source]</a>',
      '<b>Vine</b> announced it was shutting down in October 2016, freezing a whole genre of six-second loops. <a href="https://en.wikipedia.org/wiki/Vine_(service)" target="_blank" rel="noopener">[source]</a>',
      'About <b>3.4 billion people</b> were online in 2016 — roughly 46% of the world. <a href="https://www.itu.int/en/ITU-D/Statistics/Documents/facts/ICTFactsFigures2016.pdf" target="_blank" rel="noopener">[source]</a>',
      '<b>“Damn Daniel”</b> and the mannequin challenge were 2016’s native formats: inside jokes, scaled globally. <a href="https://en.wikipedia.org/wiki/Damn_Daniel" target="_blank" rel="noopener">[source]</a>'
    ],
    sites: ['Instagram', 'Snapchat', 'YouTube', 'Twitter', 'WhatsApp'],
    memes: ['Damn Daniel', 'Mannequin challenge', 'Harambe', 'Pokémon GO'],
    games: ['Pokémon GO', 'Overwatch', 'Clash Royale', 'No Man’s Sky'],
    sound: ['Drake — One Dance', 'Beyoncé — Lemonade', 'The Chainsmokers', 'iPhone alarm']
  }
];

const YEAR_INDEX = Object.fromEntries(ERAS.map((e, i) => [e.year, i]));
const GUEST_KEY = 'nostalgia-exe-guestbook-v1';
const HIT_KEY = 'nostalgia-exe-hits-v1';
const SEED_GUESTS = [
  { name: 'webmaster', msg: 'Welcome to my homepage! Don’t forget to sign the guestbook :)' },
  { name: 'xX_skatergrl_Xx', msg: 'cool page!! add me on AIM' },
  { name: 'anon1997', msg: 'under construction since 1996 lol' }
];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

let current = 0;
let started = Date.now();
let audioCtx = null;

function loadGuests() {
  try {
    const raw = JSON.parse(localStorage.getItem(GUEST_KEY) || '[]');
    return Array.isArray(raw) && raw.length ? raw : SEED_GUESTS.slice();
  } catch (e) { return SEED_GUESTS.slice(); }
}
function saveGuests(list) {
  try { localStorage.setItem(GUEST_KEY, JSON.stringify(list.slice(0, 30))); } catch (e) {}
}
function bumpHits() {
  let n = 41;
  try {
    n = parseInt(localStorage.getItem(HIT_KEY) || '41', 10);
    if (!Number.isFinite(n)) n = 41;
    n += 1;
    localStorage.setItem(HIT_KEY, String(n));
  } catch (e) { n = 42; }
  return n;
}
const pad = (n, w) => String(n).padStart(w, '0');

function renderGuests() {
  const list = loadGuests().slice(0, 8);
  const ul = $('#guestList');
  ul.innerHTML = list.map(g => `<li><b>${escapeHtml(g.name)}</b> — ${escapeHtml(g.msg)}</li>`).join('');
  $('#guestCount').textContent = `${loadGuests().length} ${loadGuests().length === 1 ? 'entry' : 'entries'}`;
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function buildEraButtons() {
  $('#eraButtons').innerHTML = ERAS.map((e, i) =>
    `<button class="era-btn" type="button" data-index="${i}">${e.year}</button>`).join('');
  $('#dialTicks').innerHTML = ERAS.map(e => `<span data-year="${e.year}">${e.year}</span>`).join('');
}

function renderCapsule(era) {
  $('#capsuleYear').textContent = era.year;
  $('#capsuleTitle').textContent = era.title;
  $('#capsuleSub').textContent = era.sub;
  $('#factsList').innerHTML = era.facts.map(f => `<li>${f}</li>`).join('');
  const chips = (arr) => arr.map(x => `<span class="chip">${escapeHtml(x)}</span>`).join('');
  $('#sitesChips').innerHTML = chips(era.sites);
  $('#memesChips').innerHTML = chips(era.memes);
  $('#gamesChips').innerHTML = chips(era.games);
  $('#soundChips').innerHTML = chips(era.sound);
}

function render() {
  const era = ERAS[current];
  document.body.dataset.era = era.year;
  const screen = $('#screen');
  screen.dataset.era = era.year;
  screen.className = 'screen era-' + era.year;
  screen.innerHTML = CHROME[era.year];

  $('#yearReadout').textContent = era.year;
  $('#eraTag').textContent = era.tag;
  $('#browserName').textContent = era.browser;
  $('#connStatus').textContent = era.conn;
  $('#yearDial').value = current;
  $('#yearDial').setAttribute('aria-valuetext', String(era.year));
  $$('#capsuleYear').forEach(el => el.textContent = era.year);

  $$('.era-btn').forEach((b, i) => b.classList.toggle('on', i === current));
  $$('#dialTicks span').forEach((s, i) => s.classList.toggle('on', i === current));

  renderCapsule(era);
  renderGuests();

  try { history.replaceState(null, '', '#' + era.year); } catch (e) {}
  screen.scrollTop = 0;
}

function go(index, opts = {}) {
  const next = (index + ERAS.length) % ERAS.length;
  if (next === current && !opts.force) return;
  current = next;
  render();
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ---------------- audio: a synthesized dial-up handshake ---------------- */
function tone(ctx, freq, start, dur, type = 'sine', gain = 0.05) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, start);
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(gain, start + 0.02);
  g.gain.setValueAtTime(gain, start + Math.max(0.03, dur - 0.04));
  g.gain.linearRampToValueAtTime(0, start + dur);
  o.connect(g).connect(ctx.destination);
  o.start(start);
  o.stop(start + dur + 0.02);
}

function playDialup() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) { toast('This browser has no Web Audio — imagine the screech.'); return; }
  try { audioCtx = audioCtx || new AC(); } catch (e) { toast('Audio is blocked in this browser.'); return; }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const ctx = audioCtx;
  const t = ctx.currentTime + 0.05;

  // dial tone
  tone(ctx, 350, t, 0.55, 'sine', 0.035);
  tone(ctx, 440, t, 0.55, 'sine', 0.035);

  // DTMF digits (a little melody, not a real number)
  const digits = [[697, 1209], [770, 1336], [852, 1477], [697, 1336], [770, 1209], [852, 1336], [697, 1477], [770, 1209]];
  digits.forEach((pair, i) => {
    const st = t + 0.65 + i * 0.11;
    tone(ctx, pair[0], st, 0.085, 'sine', 0.028);
    tone(ctx, pair[1], st, 0.085, 'sine', 0.028);
  });

  // answer tone + handshake screech
  const hs = t + 1.6;
  tone(ctx, 2100, hs, 0.5, 'sine', 0.03);
  tone(ctx, 1100, hs + 0.15, 0.4, 'sine', 0.03);

  const noiseLen = 2.4;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * noiseLen, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    const env = Math.min(1, i / 400) * Math.min(1, (data.length - i) / 400);
    data[i] = (Math.random() * 2 - 1) * 0.35 * env;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(1200, hs + 0.2);
  bp.frequency.linearRampToValueAtTime(2600, hs + 1.4);
  bp.Q.value = 2.2;
  const ng = ctx.createGain();
  ng.gain.value = 0.07;
  src.connect(bp).connect(ng).connect(ctx.destination);
  src.start(hs + 0.35);

  // warbling carriers
  [1800, 2400, 3000].forEach((f, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'square';
    o.frequency.setValueAtTime(f, hs + 0.4);
    o.frequency.linearRampToValueAtTime(f + 700, hs + 1.1 + i * 0.1);
    g.gain.setValueAtTime(0.012, hs + 0.4);
    g.gain.linearRampToValueAtTime(0.0, hs + 2.2);
    o.connect(g).connect(ctx.destination);
    o.start(hs + 0.4);
    o.stop(hs + 2.3);
  });
}

/* ---------------- interactions ---------------- */
function connect() {
  const led = $('#powerLed');
  const status = $('#connStatus');
  const btn = $('#connectBtn');
  if (btn.dataset.busy === '1') return;
  btn.dataset.busy = '1';
  led.classList.add('blink');
  status.textContent = 'DIALING…';
  playDialup();
  setTimeout(() => { status.textContent = 'HANDSHAKE…'; }, 1900);
  setTimeout(() => { status.textContent = ERAS[current].conn; }, 4400);
  setTimeout(() => { led.classList.remove('blink'); btn.dataset.busy = '0'; toast('Connected. Welcome back to ' + ERAS[current].year + '.'); }, 6200);
}

document.addEventListener('click', (ev) => {
  const btn = ev.target.closest('[data-index]');
  if (btn) { go(Number(btn.dataset.index)); return; }

  const actionEl = ev.target.closest('[data-action]');
  if (!actionEl) return;
  const action = actionEl.dataset.action;

  if (action === 'close-popup') {
    const p = actionEl.closest('.popup');
    if (p) { p.style.display = 'none'; toast('Popup closed. Another will be along shortly.'); }
  }
  if (action === 'focus-guest') {
    $('#guestName').focus();
    toast('The console guestbook is on the right — it actually saves.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  if (action === 'play') {
    actionEl.textContent = '⏳';
    setTimeout(() => { actionEl.textContent = '▶'; toast('Buffering… 12%… 2007 was not ready for this.'); }, 1200);
  }
  if (action === 'like-2016' || action === 'like-2016b') {
    const id = action === 'like-2016' ? 'likes2016' : 'likes2016b';
    const el = document.getElementById(id);
    if (!el) return;
    const n = parseInt(el.textContent.replace(/,/g, ''), 10) + 1;
    el.textContent = n.toLocaleString('en-US');
    actionEl.textContent = '♥';
    actionEl.style.color = '#ed4956';
  }
});

$('#yearDial').addEventListener('input', (e) => go(Number(e.target.value)));
$('#connectBtn').addEventListener('click', connect);
$('#randomBtn').addEventListener('click', () => {
  let n = current;
  while (n === current) n = Math.floor(Math.random() * ERAS.length);
  go(n);
  toast('Random jump → ' + ERAS[n].year);
});
$('#ringBtn').addEventListener('click', () => {
  go(current + 1, { force: true });
  toast('WebRing → ' + ERAS[current].year + ' · ' + ERAS[current].title);
});

$('#guestForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = ($('#guestName').value || 'anonymous').trim().slice(0, 18);
  const msg = ($('#guestMsg').value || '').trim().slice(0, 80);
  if (!msg) { toast('Write something in the guestbook first.'); return; }
  const list = loadGuests();
  list.unshift({ name, msg });
  saveGuests(list);
  $('#guestName').value = '';
  $('#guestMsg').value = '';
  renderGuests();
  toast('Signed. Your entry is saved in this browser only.');
});

document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea')) return;
  if (e.key === 'ArrowRight') { go(current + 1); e.preventDefault(); }
  if (e.key === 'ArrowLeft') { go(current - 1); e.preventDefault(); }
});

// konami code
(() => {
  const seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let pos = 0;
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === seq[pos]) {
      pos++;
      if (pos === seq.length) {
        pos = 0;
        go(1, { force: true });
        toast('🕹️ SECRET UNLOCKED: you are the 1,000,000th visitor. Your prize is this GeoCities page.');
      }
    } else { pos = (e.key === seq[0]) ? 1 : 0; }
  });
})();

// uptime
setInterval(() => {
  const s = Math.floor((Date.now() - started) / 1000);
  $('#uptime').textContent = `${pad(Math.floor(s / 3600), 2)}:${pad(Math.floor((s % 3600) / 60), 2)}:${pad(s % 60, 2)}`;
}, 1000);

// boot
buildEraButtons();
const fromHash = Number((location.hash || '').replace('#', ''));
current = Number.isFinite(fromHash) && YEAR_INDEX[fromHash] !== undefined ? YEAR_INDEX[fromHash] : 0;
$('#hitCounter').textContent = pad(bumpHits(), 6);
render();

// sources
$('#sourceList').innerHTML = SOURCES.map(s =>
  `<li><a href="${s.url}" target="_blank" rel="noopener">${escapeHtml(s.label)}</a></li>`).join('');
