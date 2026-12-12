/*
  EDIT THIS FILE to update the site. See README.md for the full guide.

  For each client you can fill:
    insights: { followers, posts, avgViews, reach, engagement }   (numbers; use null to hide a stat)
              engagement is a percentage, e.g. 4.2
    videos:   [ { title, url, views, thumb } ]   add as many as you like.
              The site sorts them by views and highlights the top 3,
              marking the most-viewed one as "Top video".
              thumb is optional (e.g. "assets/thumbs/ec-1.jpg").

  Example:
    videos: [
      { title: "Showroom reel", url: "https://www.instagram.com/reel/XXXXXXXX/", views: 182000 },
      { title: "Offer announcement", url: "https://www.instagram.com/reel/YYYYYYYY/", views: 96500 }
    ]
*/
window.SITE = {
  agency: {
    name: "Dotcom Savvy Marketing",
    phones: ["+91 7012283998", "+91 9496184397"],
    period: "Last 30 days"
  },
  clients: [
    { handle: "ecmotors_manjeri", name: "EC Motors, Manjeri", category: "Automobile" },
    { handle: "zubaan_hyderabadibiriyani", name: "Zubaan Hyderabadi Biriyani", category: "Food & Restaurant" },
    { handle: "travelmesh.in", name: "Travelmesh", category: "Travel" },
    { handle: "gokhair_travel", name: "Gokhair Travel", category: "Travel" },
    { handle: "dams_calicut", name: "DAMS Calicut", category: "Education" },
    { handle: "damsfmgekerala", name: "DAMS FMGE Kerala", category: "Education" },
    { handle: "campusabroad_edu", name: "Campus Abroad", category: "Education" },
    { handle: "tconebuilders", name: "TC One Builders", category: "Construction" },
    { handle: "rizqmentor_", name: "Rizq Mentor", category: "Education" },
    { handle: "qtechexperts", name: "Q Tech Experts", category: "Technology" },
    { handle: "sparkpointbiz", name: "Spark Point", category: "Business" }
  ].map(c => Object.assign({
    insights: { followers: null, posts: null, avgViews: null, reach: null, engagement: null },
    videos: []
  }, c))
};
