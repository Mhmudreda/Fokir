
let aboutOffset = $('#about').offset().top;

$(window).scroll(function(){
  let wScroll =  $(window).scrollTop()

if(wScroll > aboutOffset - 50)

{
    $('#navbar').css('background', 'rgba(0,0,0,.3')
    $('#btnup').fadeIn(300)

}
else
{
    $('#navbar').css('background', 'transparent')
    $('#btnup').fadeOut(300)


}
})

$('#btnup').click(function(){
 $('html , body').animate({scrollTop:'0'} , 700)
})



$("a[href^='#']").click(function(e){

  let linkHref =  $(e.target).attr('href')


  let serviceOffset = $(linkHref).offset().top;

  $('html , body').animate({scrollTop:serviceOffset} , 2000)


})

/*

$(document).ready(function(){
  let fullDate = new Date()
  console.log( 'document' ,fullDate.getMilliseconds())
})

window.addEventListener('load' , function(){

  let fullDate = new Date()
  console.log( 'window' ,fullDate.getMilliseconds())

})

*/



$(document).ready(function(){

  $("#loading .lds-ripple").fadeOut(2000,function(){
    $("#loading").fadeOut(2000,function(){

    $('body').css('overflow-y' , 'auto')

  })
})


})


/*
window.addEventListener('load' , function(){

  $("#loading .lds-ripple").fadeOut(2000,function(){
    $("#loading").fadeOut(2000,function(){

    $('body').css('overflow-y' , 'auto')

  })
})
})

*/