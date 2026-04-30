function doPost(e) {
  try {
    const spreadsheet = SpreadsheetApp.openById("YOUR_GOOGLESHEET_ID");
    const sheet = spreadsheet.getSheetByName("Sheet1");

    const payload = JSON.parse(e.postData.contents);
    const jobs = payload.jobs;

    if (!jobs || !Array.isArray(jobs) || jobs.length === 0) {
      throw new Error("No jobs data found");
    }

    // Lấy toàn bộ ID hiện có từ cột A (bỏ header)
    const lastRow = sheet.getLastRow();

    let existingIds = new Set();

    if (lastRow > 1) {
      const existingData = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      existingIds = new Set(
        existingData.flat().map(id => String(id).trim())
      );
    }

    // Filter jobs mới
    const newJobs = jobs.filter(job => {
      const jobId = String(job.id || "").trim();
      return jobId && !existingIds.has(jobId);
    });

    if (newJobs.length === 0) {
      return ContentService.createTextOutput(
        JSON.stringify({
          status: "success",
          rowsAdded: 0,
          message: "No new jobs to add"
        })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const values = newJobs.map(job => [
      job.id || "",
      job.title || "",
      job.responsibilities || "",
      job.requirements || "",
      job.nice_to_have || "",
      job.location_requirement || "",
      job.benefits || "",
      job.companyName || "",
      job.location || "",
      job.country || "",
      job.postedAt || "",
      job.applicantsCount || "",
      job.salary || "",
      job.seniorityLevel || "",
      job.employmentType || "",
      job.workplaceTypes || "",
      job.link || ""
    ]);

    const startRow = sheet.getLastRow() + 1;

    sheet.getRange(startRow, 1, values.length, values[0].length)
      .setValues(values);

    return ContentService.createTextOutput(
      JSON.stringify({
        status: "success",
        rowsAdded: values.length,
        skippedDuplicates: jobs.length - values.length,
        sheetName: sheet.getName(),
        spreadsheetUrl: spreadsheet.getUrl(),
        startRow: startRow
      })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({
        status: "error",
        message: error.toString()
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}