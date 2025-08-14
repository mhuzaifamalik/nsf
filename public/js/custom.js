AOS.init({ once: true })
$(document).ready(function () {
  var url = window.location.pathname;
  var filename = url.substring(url.lastIndexOf('/') + 1);
  if (filename == "") {
    filename = "/"
  }
  $("header .nav-item .nav-link").removeClass("active");
  $(`header .nav-item .nav-link[href="${filename}"]`).addClass("active")
});
$(window).scroll(function (e) {
  var scroll = $(window).scrollTop();
  if (scroll >= 100) {
    $("header").addClass("scroll");
  } else {
    $("header").removeClass("scroll");
  }
})
$(window).on('load', () => {
  $("body").addClass("loaded")
})

var month;
var year;
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
$(document).ready(function () {
  const today = new Date(Date.now())
  month = today.getMonth()
  year = today.getFullYear()
  fetchCalendarData()
})

$(".prev-month").click(function () {
  month == 1 ? month = 11 : month--
  month == 11 ? year-- : null
  fetchCalendarData()
})

$(".next-month").click(function () {
  month == 11 ? month = 1 : month++
  month == 1 ? year++ : null
  fetchCalendarData()
})

const fetchCalendarData = async () => {
  $(".hijri-calendar .calendar-wrapper").addClass("loading")
  $("#month-year").html(`${months[month]} ${year}`)
  const calendarRes = await fetch(`https://api.aladhan.com/v1/gToHCalendar/${month + 1}/${year}`)
  const calendarData = await calendarRes.json()
  console.log("calendarData", calendarData)
  // $("#calendar-data").html()
  let weekday = 1
  $(`#calendar-data td .info`).html("")
  $(`#calendar-data td .info`).addClass('disabled')
  calendarData.data.forEach((day) => {
    if (day.gregorian.weekday.en == 'Sunday' && day.gregorian.day !== "01") {
      weekday++
    }
    const dayTd = $(`#calendar-data [data-week="${weekday}"] [data-day="${day.gregorian.weekday.en}"] .info`)
    let holidayHtml = ""
    if (day.hijri.holidays.length > 0) {
      holidayHtml += `<ul class='holiday'>`
      day.hijri.holidays.forEach(holiday => {
        holidayHtml += `<li>${holiday}</li>`
      })
      holidayHtml += `</ul>`
    }
    $(dayTd).html(`<ul class="day">
      <li class="gregorian">${day.gregorian.day}</li>
      <li class="hijri">${day.hijri.day == "01" ? `${day.hijri.month.en} ` : ""}${day.hijri.day}</li>
      </ul>
      ${holidayHtml}
    `)
    $(dayTd).removeClass('disabled')
    $(".hijri-calendar .calendar-wrapper").removeClass("loading")
  })
}

$('.quran-silder').owlCarousel({
  loop: true,
  margin: 10,
  dots: false,
  autoplay: true,
  autoplayTimeout: 3000,
  autoplayHoverPause: false,
  nav: true,
  responsive: {
    0: {
      items: 1
    },
    600: {
      items: 3
    },
    1000: {
      items: 5
    }
  }
})
$(".read-more-btn").click(function () {
  let elem = $(this).prev()
  let type = $(elem).data('type')
  switch (type) {
    case 'less':
      $(elem).attr('data-type','more')
      let lessText = $(elem).data('less-text')
      $(elem).html(lessText)
      break;  
      default:
      let currentText = $(elem).html()
      let text = $(elem).data('text')
      $(elem).html(text) 
      $(elem).attr('data-less-text',currentText)
      $(elem).attr('data-type','less')
      break;
  }
})

$('.namaz-timing').owlCarousel({
  loop:true,
  margin:10,
  autoWidth:true,
  nav:false,
  dots: false,
  autoplay: true, // Enable autoplay
  autoplayTimeout: 5000, // Set autoplay speed (3000ms = 3s)
  autoplayHoverPause: true, // Pause on mouse hover
  autoplaySpeed: 900,
  responsive:{
      0:{
          items:1
      },
      600:{
          items:3
      },
      1000:{
          items:5
      }
  }
})

$('.eid-mubarak-1').owlCarousel({
  loop:true,
  margin:10,
  nav:false,
  dots: false,
  autoplay: true, // Enable autoplay
  autoplayTimeout: 3000, // Set autoplay speed (3000ms = 3s)
  autoplayHoverPause: true, // Pause on mouse hover
  autoplaySpeed: 900,
  responsive:{
      0:{
          items:1
      },
      600:{
          items:3
      },
      1000:{
          items:3
      }
  }
})