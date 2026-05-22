function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6hXr3NzIWv6":
        Script1();
        break;
      case "6buJzdbHl6m":
        Script2();
        break;
      case "6dKpExRK4Nz":
        Script3();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgSongku');
audio.src="soundku.mp3";
audio.load();
audio.play();
audio.volume=0.5;
}

function Script2()
{
  var audio = document.getElementById("bgSongku");



if(audio){

    

audio.pause();



}
}

function Script3()
{
  var audio = document.getElementById("bgSongku");



if(audio){

    

audio.play();



}
}

