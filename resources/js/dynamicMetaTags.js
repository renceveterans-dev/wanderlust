

	setMetaTags();

	function getPageFile()
	{
  		var filename = location.pathname.substring(location.pathname.lastIndexOf('/')+1);
		return filename;
  	}

  	function getByPage() 
  	{
  		let filename = getPageFile();
  		let tourItems = TOUR_LIST.tourItems;
  		let tourArr = tourItems.filter(tour => tour.filename == filename);
  		let currentTour = tourArr[0];
  		return currentTour;
  	}

	function setMetaTags()
	{

		let tourItem = getByPage();

		var title = tourItem.title;
		var type = "artile";
		var url = TOUR_LIST.baseUrl+"tour/"+tourItem.filename;
		var description = tourItem.description;
		var image = TOUR_LIST.baseUrl+tourItem.cover;
		var image_url = TOUR_LIST.baseUrl+tourItem.cover;
		var twitter_image = TOUR_LIST.baseUrl+tourItem.cover;

		document.querySelector('meta[property="og:title"]')
		.setAttribute("content", title);
		document.querySelector('meta[property="og:type"]')
		.setAttribute("content", type);
		document.querySelector('meta[property="og:url"]')
		.setAttribute("content", url);
		document.querySelector('meta[property="og:description"]')
		.setAttribute("content", description);
		document.querySelector('meta[name="description"]')
		.setAttribute("content", description);
		document.querySelector('meta[property="og:image"]')
		.setAttribute("content", image);
		document.querySelector('meta[property="og:image:url"]')
		.setAttribute("content", image_url);
		document.querySelector('meta[property="twitter:image"]')
		.setAttribute("content", twitter_image);

		document.title = title;

	}