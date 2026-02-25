// function to generate random image number
function return_entry() {
   var tst=1
   var newval=0
   while(tst == 1) {
	var seedvalue = Math.round(Math.random() * 100)
	newval = seedvalue % gamepieces;
	if (newval < gamepieces && newval >= 0) 
	   if (game_array[newval].src == dummyvalue) {
		tst = 0
	      }
   }
   return newval
}

manytimes = 1
// function t;o process clicking on an image
function click_image(img) {
	if (currenthits == 2) 				// if end of round reset
		reset(); 
	if (img == oldimgnbr) return			// if click same image twice

	if (navigator.appName == "Microsoft Internet Explorer")
		thisimage = document.images[img];
	else 
		thisimage = document.layers[img].document.images[0];
	if (thisimage.src == dummyvalue) return	// if clicking on winning square
	thisimage.src = game_array[img].src		// get game image
	currenthits++					// increment hits

	// if first try in round, capture image and image number
	if (currenthits == 1) {				
		oldimage.src = thisimage.src
		oldimgnbr = img
		}

	// else, see if a match has occurred
	else {
		if (oldimage.src == thisimage.src) {	// won match
		   winorlose = 1;
		   theobjs["won"].objShow();
		   theobjs["lose"].objHide();
		   }
		else {						// lost match
		   winorlose = 0;
		   theobjs["won"].objHide();
		   theobjs["lose"].objShow();
		   }
		oldimage.src="game1.jpg"
		}
}

// end of round, or game, and reset board pieces, or mark winner
function reset() {

   // if won round
   if (winorlose == 1) {
       if (navigator.appName == "Microsoft Internet Explorer") 
	    document.images[oldimgnbr].src = "game1.jpg";
	 else
          document.layers[oldimgnbr].document.images[0].src=
		"game1.jpg";
       thisimage.src="game1.jpg";
	 goodpoints++;
       if (goodpoints >= numimages) {
       	var current_score = score;
		if ((current_score + 0) > 0) {
		   theobjs["winning2"].objSetZIndex(5);
		   theobjs["winning2"].objShow();
		   }
		else {
		   theobjs["winning1"].objSetZIndex(5);
		   theobjs["winning1"].objShow();
		   }
		}
	  }

    // if lost round
    else {
   	thisimage.src="game2.jpg";
   	score-=20;
	var strng = "<H2>Score: " + score + "</H2>";
	if (navigator.appName != "Microsoft Internet Explorer"){
   	   document.layers[oldimgnbr].document.images[0].src=
		"game2.jpg";
	   }
	else {
   	   document.images[oldimgnbr].src="game2.jpg";
	   }
	theobjs["scoreboard"].replace_html(strng);
	}

   currenthits=0
	
}

// function to reset board for new game
function new_game() {
   window.location.reload();
}

