### Starting the Environment

Steps:
1. Start Docker Desktop  
2. Run `start-n8n.bat`  
3. Open your browser and navigate to `http://localhost:5678`  

---

## 📊 Templates

### Content Generation Pipeline

The `Templates/linkedin_job_search/` directory contains a complete workflow for LinkedIn job search:

---

**Workflow Features**:

1. When clicking ‘Execute workflow’: Manual trigger node to start the pipeline  

2. Linkedin remote JD: Copy your LinkedIn job searching URL from LinkedIn and paste into this node (used as input queries for scraping)  

3. Linkedin Scraper: Job scraper by Apify, this will return the list of jobs scraped from LinkedIn in JSON format  

4. Merge JD: Combine results from multiple scraping sources (Data Engineer, Data Analyst, ETL, etc.) into a single dataset to avoid duplicated execution in downstream nodes  

5. Filter: Filter applicants count and job titles / seniority level to reduce noise  

6. After filtered: Combine filtered outputs into a unified stream before processing  

7. Deduplication: Remove duplicate jobs across multiple queries (recommended key: job link or title + company)  

8. Parsing JD: Parse the job description and extract only the necessary information (responsibilities, requirements, etc.)  

9. Location and Reformat Date: Normalize job location and posting date (`postedAt`) into consistent format  

10. Filter Location: Filter jobs based on required location (e.g. Remote jobs only)  

11. Reformat output: Transform and structure the job list into an array format suitable for exporting  

12. Export to GoogleSheet: Export processed job data to Google Sheets via Web App endpoint  

---

**To Use**:

1. Import `My workflow.json.json` into n8n  

2. Configure Apify credentials and parameters in node `Linkedin Scraper`  
	- Create an Apify account (each account includes free $5 per month)  
	- Configure Apify credentials:  
		- Go to Apify → Settings → Integrations  
		- Copy `Personal API Token`  
		- Paste into n8n credentials  
	- In Apify:  
		- Search for a LinkedIn scraper actor  
		- Run it once  
		- Copy the generated JSON input  
	- Paste the JSON into `Input JSON` field in this node  

3. Create a GoogleSheet and deploy a Web App script  
	- Create a Google Sheet (use template: `GoogleSheet Template.xlsx`)  
	- Open Google Sheet in browser  
	- Click:  
		`Extensions → Apps Script`  
	- Copy script from `WebAppScript.js` and paste into editor  
	- Deploy:  
		- Description: your app name  
		- Execute as: your Gmail account  
		- Who has access: **Anyone**  
	- Copy Web App URL and paste into the URL field in node `Export to GoogleSheet`  

4. Adjust parameters as needed and run the flow  
	- Modify LinkedIn search URLs  
	- Adjust filters (applicants count, location, etc.)  
	- Execute workflow  

---

**Notes (Important)**:

- LinkedIn filters (time, remote, keyword) are **not fully reliable** → always re-filter in the workflow  
- Avoid using `OR` in LinkedIn search → use multiple queries instead  
- Duplicate jobs may appear across queries → Deduplication step is required  
- Merge node (Append mode) is used to combine multiple sources before processing  

---

**Last Updated**: 5 May 2026  
**n8n Version**: 2.4.6  