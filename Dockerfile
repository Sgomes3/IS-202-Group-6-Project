FROM nginx:alpine

COPY index.html /usr/share/nginx/html/index.html
COPY task_2.html /usr/share/nginx/html/task_2.html
COPY style.css /usr/share/nginx/html/style.css
COPY Lab_5_Agentic_Inventory_Solution.pdf /usr/share/nginx/html/Lab_5_Agentic_Inventory_Solution.pdf

EXPOSE 80
