$(document).ready(function () {
  $(".ventabs > div").on("click", function () {
    const testId = $(this).data("testid");
    const targetId = "vh" + testId; 

    $("[data-testid^='vh']").hide();

    $(`[data-testid='${targetId}']`).show();

    $(".ventabs > div").removeClass("active");

    $(this).addClass("active");
  });

  $(".ventabs > div:first").trigger("click");
});


// $(document).ready(function () {
//   $('#example').DataTable({
//     responsive: true,
//     pageLength: 25,
//     aLengthMenu: [
//       [10, 25, 50, 100, 200, -1],
//       [10, 25, 50, 100, 200, "All"]
//     ],
//     order: []
//   });
// });
