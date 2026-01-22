# Reusable Asset: Mortgage Assistant Agent - LOLA Bank (watsonx orchestrate)

----

| ![frontend1](./images/frontend1.png) | ![frontend2](./images/frontend2.png) |
|--------------------------------------|--------------------------------------|

## Overview
This is a repo which contains a reusable asset of mortgage assistant agent, powered by watsonx orchestrate and its ADK.
You will find:
1. Guideline to set up and configure the mortgage assistant agent and collaborators
2. Back up of all agents & tools you can plug in to your env
3. Custom mobile UI which allows you to run locally with agent chat embedded

### What this mortgage agent does
1. Use customer's data to tailor mortgage options
2. Answer general mortgage related query
3. Use customer's data to provide personalised mortgage advise, including potential mortgage affordability
4. Schedule meeting with mortgage adviser for customer
5. Create JIRA ticket for mortgage adviser

### Pre-requisites
1. Access to watsonx orchestrate instance
2. watsonx orchestrate ADK installed
3. JIRA instance
4. Access to deploying fastAPI (e.g. CodeEngine / Openshift Cluster) (optional - see below for details)

You can find a short video of the mortgage assistant agent [here](https://ibm.box.com/s/j043cexfmw65rz1889my6ncuenc42bym)

----

## Agents

You will be able to work with:
- Multiple agents structure (orchestrator agent & collaborators)
- Tools imported from OpenAPI spec
- Custom Python tools
- Pre-built agents & tools (JIRA)

### Orchestrator Agent
This agent serves as the central coordinator for handling customer banking-related queries. It intelligently delegates tasks to a suite of specialised collaborator agents to ensure a smooth and helpful user journey.

All other agents(except JIRA) are collaborators which the agent actively uses to answer queries. 

Agent logic and configuration can be found under:
`orchestrator_agent`

### Helper Agent
Agent that retrieves account information from customer mortgage account system via API and then returns a response in natural language.

An API is used that returns information about customers monthly income in their current account, customer location. details of another product that might affect their mortgage acceptability - a loan, savings information etc. A FastAPI backend has been developed for this, including 2 hardcoded customer ids (1 and 2). The code is located under `helper/api`.

In order for the agent to work, we first have to deploy the api instance under `./helper/api` in code engine (or Openshift) and take the public url and replace the server url in:
1. the openapi yaml line 9 in `./helper/tools/openapi_spec.yaml`
2. the openapi json line 13 in `./helper/api/openapi.json`

The agent's information can be found under `helper/agents`. 

### Mortgage RAG Agent
This Retrieval-Augmented Generation (RAG) agent answers mortgage-related questions and provides the user with examples such as when they ask a question.

The account information gathered by `Helper Agent` and incorporates a PDF-based knowledge base to enhance its responses in types of mortgages available and mortgage-related definitions. 

The pdfs are found in `mortgage_rag/agents/Knoweldge_base_docs` and contain basic mortgage information applicable to a wide range of lenders in the UK. 

Agent logic and configuration can be found under:
`mortgage_rag`

### Mortgage calculator agent Agent
This agent calculates the mortgage affordability of a customer based on their financial position—specifically their savings and annual income.

The agent first attempts to retrieve the customer's financial information (savings and income).

If monthly net income is available, it uses a custom tool [`reverse_net_to_gross`](./mortgage_calculator/tools/gross_calculator.py) to convert it to annual gross income.

Once all necessary data is gathered, the agent confirms the values with the user to ensure accuracy.

The agent then uses the tool [`calculate_mortgage_affordability`](./mortgage_calculator/tools/calculate_mortgage_affordability.py) to compute:
- Potential loan amount
- Deposit
- Estimated property value
These are calculated using a predefined formula based on the user's savings and annual income.

Agent logic and configuration can be found under: `mortgage_calculator`

### Meeting Helper Agent
This agent assists customers in scheduling mortgage meetings by finding nearby branches and available appointments.

The agent retrieves the customer's address and uses the tool [`find_nearest_branches`](./meeting_helper/tools/branch_locator.py) to calculate distances to five hardcoded branch locations.
It then returns the three closest branches for the customer to choose from.

Once a branch is selected, the agent uses the tool [`find_available_meeting`](./meeting_helper/tools/branch_locator.py) to fetch available appointments.
These include date, time, and mortgage advisor details, based on hardcoded availability.

After the customer selects an appointment, the agent schedules the meeting by calling the `JIRA` agent, which creates a corresponding Jira ticket.

Agent logic and configuration can be found under:
`meeting_helper`

### JIRA Agent
This agent that conects to your JIRA board and using the pre-built `create an issue in JIRA` tool to create tickets with the following information:
- project_id (from JIRA)
- issuetype_id (from JIRA)
- Summary (Customer ID value)
- Description (chat summary)

Agent logic and configuration can be found under:
`JIRA`

#### Connecting to JIRA
Set up an account for JIRA in the watsonx Orchetsrate UI go to `manage/connections` search for JIRA you will add they key-pair value for `JIRA Url` and `JIRA` in both the draft and live environments.

Note: to create a JIRA API key in the JIRA ui navigate to account `settings/security/create_and_manage_API_tokens`.

![jira_connection](./images/jira_connection.png)

If you configure connection on the UI - the UI adds "\\" by default to the base url which will cause issue (double \\\ calling api from tool), using the adk workaround to set credentials:

```
orchestrate connections configure --app-id jira_basic_ibm --env live --kind basic --type team --url https://ceukipilot.atlassian.net

orchestrate connections set-credentials --app-id jira_key_value --env live -e Base_Url=https://ceukipilot.atlassian.net
```

----
## Installation
### Importing tools

Some of the agents have specific custom/pre-built tooling. 

To import python tools you need to run the following command:

`orchestrate tools import -f <path_to_tool> -k python`

If you need to install special requirements for your custom tool you should run:

`orchestrate agents import -f <path_to_agent_yaml> -k python -r <path_to_requirements>`

To import openapi tools you need to run the following command:

`orchestrate tools import -f <path_to_tool> -k openapi`


For our case we need to import the following tools:

```
orchestrate tools import -f ./mortgage_calculator/tools/calculate_mortgage_affordability.py -k python

orchestrate tools import -f ./mortgage_calculator/tools/gross_calculator.py -k python

orchestrate tools import -f ./meeting_helper/tools/branch_locator.py -k python -r ./meeting_helper/tools/requirements.txt

orchestrate tools import -f ./meeting_helper/tools/find_available_meeting.py -k python
```

For the helper agent you can either import the tool by using the openapi spec through the ui, or via the ADK:
`orchestrate tools import -f ./helper/tools/openapi_spec.yaml -k openapi`

In case you haven't deployed the api in Code Engine (or OpenShift), you could import it as a custom python tool as the other tools, make sure you update the agent YAML file with the correct tool name if you prefer to go this route:
`orchestrate tools import -f ./helper/tools/get_customer_details.py -k python`

For the JIRA agent there are additional steps as this is a pre-built tool. 
1. You need to find the prebuilt tool using the following command: `orchestrate tools list`
2. Find `create_an_issue_{id}`
3. Use the name of this tool (include the number) as your tool name in the agent YAML. 

![tools_list](./images/tools_list.png)

If the `create_an_issue_{id}` tool (with description: Creates an issue in Jira.) does not appear in the list please do this first: manually add the create_an_issue JIRA tool to your project through watsonx Orchestrate UI and repeat the steps above.

Note: Currently you are unable to upload knowledge bases through the adk but these pdfs can be uploaded in the watsonx Orchetsrate UI directly.

----
### Importing agents

To import custom agents you need to run the following command:

`orchestrate agents import -f <path_to_agent_yaml>`


For our case we need to import the following agents:

```
orchestrate agents import -f ./helper/agents/LOLA_Helper_Agent_Greeting.yaml

orchestrate agents import -f ./JIRA/jira_agent.yaml

orchestrate agents import -f ./mortgage_calculator/agents/Mortgage_Calculator_Agent.yaml

orchestrate agents import -f ./mortgage_rag/agents/Mortgage_RAG_Agent_6784AW.yaml

orchestrate agents import -f ./meeting_helper/agents/meeting_helper.yaml

orchestrate agents import -f ./orchestrator_agent/agents/orchestrator_agent_lola.yaml
```

Note: for the JIRA agent make sure you update the YAML file with the correct tool name.

Note: You should make sure that you import the orchestrator agent last, as it is mentioning the other agents in the yaml file. Also you should import the JIRA agent before the meeting helper, for the same reason.

----
### Environment Variables

Before running the application for the mobile ui, you need to set up your environment variables.

1.  Create a `.env.local` file by copying the example file:

    ```bash
    cp .env.example .env.local
    ```

2.  Open `.env.local` and add the required values for the watsonx Orchestrate.

To get all the information for the .env file run the following command: 

```
orchestrate channels webchat embed --agent-name=orchestrator_agent_lola
```

Note: you can only do this once you have deployed all of the agent in the watsonx Orchestrate UI.

----
## Running mobile UI 
To run the mobile ui, refer to [`./frontend/README.md`](./frontend/README.md)

----
## Observability & Langfuse
You can enable Langfuse for observability locally or on SaaS.

- To set up locally: [here](https://developer.watson-orchestrate.ibm.com/llm/observability)
- To set up SaaS: [here](https://github.ibm.com/Lukas-Ng/wxo-saas-langfuse)

## Contact
If you have any questions, feel free to reach out to:
- Lukas Ng: AI Engineer, Client Engineering (lukas.ng@ibm.com)
- Lida Petropoulou: AI Engineer, Client Engineering (lida.petropoulou@ibm.com)
- Amy Flanagan-Jones: AI Engineer, Client Engineering (amy.flanagan-jones@ibm.com)
- Omer Omer: Platform Engineer, Client Engineering (Omer.Omer@ibm.com)
