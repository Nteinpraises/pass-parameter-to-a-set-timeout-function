 var x=0;
        function setup() {
            createCanvas(200, 200);
            setTimeout(rainbow,  3000);
        }

        function rainbow() {
            createP("rainbow");
            setTimeout(rainbow,  3000);
        }

        function draw() {
            background(51);
            stroke(255);
            line(x,0,x,height);

            x=x+3;
        }