# Saanjha – Sharing More. Wasting Less.
### "Saanjha-Angan":A Community-Driven and Coordinated Resource-Sharing Platform

In Indian culture, sharing has always been a cherished tradition passed down through generations. Sanjha carries this value forward by connecting people and making surplus resources accessible to those who need them.

**Because what is surplus for one person can be valuable to another.**

## 1. Problem Statement

Many usable products and everyday resources go to waste because people with surplus items often lack a convenient way to connect with those who need them.

At the same time, individuals who could benefit from these resources may not know where to find them. The absence of an organised and coordinated platform makes resource sharing difficult, limiting opportunities for reuse and community participation.

## 2. Our Solution

Saanjha is a community-driven platform that brings people together through coordinated resource sharing.

It allows users to list surplus products, discover available resources, and claim items they need. By providing product details, quantity tracking, pickup information, and availability status, Sanjha makes sharing more accessible and organised.

Our aim is to transform individual acts of sharing into a collective community effort.

## 3. Key Features

- **List Surplus Products:** Add products with descriptions and quantities.
- **Discover Resources:** Browse products shared by other community members.
- **Claim Items:** Claim resources that are available.
- **Quantity Tracking:** Keep track of listed quantities.
- **Pickup Information:** Share pickup-zone details to support coordination.
- **Availability Status:** Identify available and claimed products.
- **Dashboard:** View resource and platform information.
- **Filters:** Find relevant listings more easily.

## 4. Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| Vite | Development server and build tool |
| JavaScript | Application functionality |
| Tailwind CSS | Styling and responsive design |
| CSS | Additional styling through `src/index.css` |

### Backend & Database

| Technology | Purpose |
|---|---|
| Amazon API Gateway | API management and request routing |
| AWS Lambda | Serverless backend computation |
| Amazon DynamoDB | NoSQL database for application data |

### Deployment & Version Control

| Technology | Purpose |
|---|---|
| AWS Amplify | Application hosting and CI/CD |
| GitHub | Source-code management |
 
AWS Amplify is connected to the GitHub `main` branch for deployment.

## 5. System Architecture

```text
             COMMUNITY USERS
                    |
                    v
             REACT FRONTEND
             (Vite + Tailwind)
                    |
                    v
            AMAZON API GATEWAY
                    |
                    v
                AWS LAMBDA
                    |
                    v
            AMAZON DYNAMODB

       AWS AMPLIFY – FRONTEND HOSTING
       GITHUB – SOURCE CODE & VERSION CONTROL
```

## 6. Installation & Setup

### Prerequisites

- Node.js
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/sarthvi/aws_winter.git
```

### Navigate to the Project

```bash
cd aws_winter
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

### Create a Production Build

```bash
npm run build
```

## 7. Environment Variables

Saanjha uses AWS services for its backend integration. Any required configuration values should be provided through environment variables.

1. Create a `.env` file in the project root if required by the application.
2. Add the actual environment variable names and values used by the project.
3. Configure the corresponding variables in AWS Amplify for deployment, where applicable.
4. Never commit secret keys, credentials, or sensitive configuration values to GitHub.

**Note:** Refer to the project's actual configuration and API integration files for the exact variable names and required values.

## 8. How It Works

1. A user lists surplus products on Sanjha.
2. The application makes the listings available for the community to explore.
3. Other users discover resources they need.
4. Interested users claim available items.
5. Pickup details support coordination between users.
6. Listing availability and quantity information help users track resources.

The frontend communicates with the backend through API Gateway. Lambda handles backend operations, while DynamoDB stores application data.

## 9. Challenges Faced

- Integrating the React frontend with AWS backend services.
- Understanding serverless architecture and API communication.
- Managing application data through DynamoDB.
- Configuring AWS Amplify deployment with GitHub.
- Coordinating the different components into a functional application.

## 10. Future Scope

- **Location-Based Discovery:** Find available resources in nearby areas.
- **User Verification:** Build a more trusted sharing community.
- **NGO Partnerships:** Connect with NGOs and local organisations.
- **Pickup Scheduling:** Improve coordination between people sharing and claiming resources.
- **Notifications:** Provide updates about listings and claims.
- **Community Impact Dashboard:** Track resources shared and waste potentially reduced.
- **Scalability:** Extend the platform to support more users and communities.

## 11. Project Links

- **GitHub Repository:** https://github.com/sarthvi/aws_winter
- **Live Application:** https://aws-winter.amplify.app
- **YouTube Demonstration:** https://youtu.be/Z1MBlK1PKy4

## 12. Team Member

**Sarthvi Shrivastava**
Student at IET DAVV Indore (3rd year Computer Science with Business Systems)

## 13. Acknowledgements

- AWS for its cloud infrastructure and services.
- Antigravity IDE for development assistance.
- Open-source tools and technologies used in building the application.

## 14. License

No separate open-source license has currently been specified for this project.

### Saanjha – "Sharing more, Wasting less".

**Let's keep the spirit of sharing alive.**