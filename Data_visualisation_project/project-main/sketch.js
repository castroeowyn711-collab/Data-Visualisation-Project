let table; 
let cloud_values = [];
let humidity_values = [];

function preload() {
  table = loadTable('weather_data.csv', 'csv', 'header')
}

function setup() {
  createCanvas(1700, 300)
  textSize(18)
  background(133, 224, 255)

  print(table.getRowCount() + 'total rows in table')
  print(table.getColumnCount() + 'total columns in table')

  const rows = table.getRowCount()

  // row is actually an hourly interval.
  for (let row = 0; row < rows; row++) {
    const temp = table.getNum(row, 'temperature');
    const ftemp = table.getNum(row, 'feels_like');
    const weather = table.getNum(row, 'weather_code')

    cloud_values[row] = table.getNum(row, 'clouds');
    humidity_values[row]= table.getNum (row, 'humidity');

    let hpos = map(row, 0, rows - 1, 20, width - 20)
    push()
    translate(hpos, 0)

    // Vertical bar chart for temperature: and we map the height (20℃ = 200 pixels).
    const temp_height = map(temp, 0, 20, 0, 200) 

    push()
    translate(-6, 0)
    flower(0, height - temp_height, 10)
    pop()

    // separate bar chart for 'feels_like'
    const ftemp_height = map(ftemp, 0, 20, 0, 200)
    noStroke()
    fill(0, 128, 0)
    rect(-2, height - ftemp_height, 4, ftemp_height)

    //as the weather code increases the colour gets closer to white
    const r = map(weather, 0, 100, 0, 255)
    const g = map(weather, 0, 100, 0, 255)
    const b = 255
    fill(r, g, b)

    // Rectangle size is constant:
    rect(-2, height - 250 , 4, 30)

    if (weather == 61) {
      fill(100, 255, 255)
      rect(-2, height - 300 , 4, 30)
    } else if (weather == 80) {
      fill(255, 200, 0)
      rect(-2, height - 330 , 4, 30)      
    }
    
    pop()
  }

  //Clouds line graph 
  stroke(255)
  strokeWeight(2)
  noFill()
  
  for (var i = 0;  i < rows - 1; i++) {
    line(
      map(i, 0, rows - 1, 20, width - 20),
      height - cloud_values[i] * 2, 
      map(i + 1, 0, rows - 1, 20, width - 20),
      height - cloud_values[i + 1] * 2
    );
  }
 
  // adds cloud icons on each end of the line graph. makes it easier to differentiate between the 2 line graphs
  noStroke();
  fill(255);
  cloud_shape(
    map(0, 0, rows - 1, 20, width -20),
    height - cloud_values[0] * 2
  );
  cloud_shape(
    map(rows - 1, 0, rows - 1, 20, width - 20),
    height - cloud_values[rows - 1] * 2
  );

  // Humidity line graph
  stroke(57, 188, 243)
  strokeWeight(2)
  noFill()

  for (var i = 0; i < rows- 1; i ++) {
    line(
      map(i, 0, rows - 1, 20, width - 20),
      height - humidity_values[i] * 2,
      map(i + 1, 0, rows - 1, 20, width - 20),
      height - humidity_values[i + 1] * 2
    );
  }

  // adds a water droplet icon on each end of the line graph
  noStroke();
  fill(57, 188, 243)
  water_droplet(
    map(0, 0, rows - 1, 20, width - 20),
    height - humidity_values[0] * 2,
    7
  );
  water_droplet(
    map(rows - 1, 0, rows - 1, 20, width - 20),
    height - humidity_values[rows - 1] * 2,
    7
  );

}

//function for the cloud shape
function cloud_shape(xpos, ypos) {
  ellipse(xpos, ypos, 10, 10);
  ellipse(xpos + 7, ypos, 7, 7);
  ellipse(xpos - 7, ypos, 8, 8);
}

//function for the water droplet shape
function water_droplet(x, y, size) {
  fill(57, 188, 243);
  noStroke();
  arc(x, y, size, size, 0, PI);
  triangle(
    x - size / 2, y + size * 0.3,
    x + size / 2, y + size * 0.3,
    x, y - size
  );
}

//flower shape
function flower(x, y, size) {

  stroke(0, 150, 0);
  strokeWeight(3);
  line(x, height, x, y + size / 2);

  const spacing = size / 2;

  noStroke();

  // petals for the flower
  fill(255);
  circle(x - spacing, y - spacing, size);
  circle(x + spacing, y - spacing, size);
  circle(x - spacing, y + spacing, size);
  circle(x + spacing, y + spacing, size);

  //centre of the flower
  fill(215, 217, 63)
  circle(x, y, size);
}