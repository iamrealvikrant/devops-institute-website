# Vikrant Wagh - DevOps Institute Website

Static, responsive, interactive website designed to run behind Nginx.

## Included
- Home / hero section
- Course search
- Interactive course detail modal
- DevOps learning roadmap
- Instructor section
- Contact/interest form (frontend demo)
- Dark/light theme
- Mobile responsive navigation

## Kubernetes deployment idea

Create a ConfigMap from these files:

kubectl create configmap devops-site \
  --from-file=index.html \
  --from-file=style.css \
  --from-file=script.js

Then mount the ConfigMap at `/usr/share/nginx/html` in the existing Nginx Deployment.

Important: the exact Deployment name in the user's cluster must be checked with:
kubectl get deploy -A

After mounting the ConfigMap, restart the Deployment and keep the existing Service/HTTPRoute/Gateway.
