# 🧩 WebApp Microservices Project (Kubeadm Cluster on EC2)

This project demonstrates a **microservices-based web application** deployed on a **Kubernetes cluster (kubeadm)** running on **AWS EC2 instances**.

## 🚀 Components
- **Frontend:** React/Node-based web UI
- **Backend:** REST API service
- **MongoDB:** Persistent database using PV, PVC, and StorageClass
- **Ingress:** NGINX-based HTTP routing

## ☸️ Kubernetes Resources
| File | Description |
|------|--------------|
| backend-deploy.yaml | Backend Deployment |
| backend-svc.yaml | Backend Service |
| frontend-deploy.yaml | Frontend Deployment |
| frontend-svc.yaml | Frontend Service |
| mongo-deploy.yaml | MongoDB Deployment |
| mongo-pv.yaml | Persistent Volume |
| mongo-pvc.yaml | Persistent Volume Claim |
| mongo-svc.yaml | MongoDB Service |
| ingress-web.yaml | Ingress Resource |
| storageclass.yaml | Storage Configuration |



## 💡 Deployment Steps
1. Apply storage and Mongo manifests:
   ```bash
   kubectl apply -f storageclass.yaml
   kubectl apply -f mongo-pv.yaml
   kubectl apply -f mongo-pvc.yaml
   kubectl apply -f mongo-deploy.yaml
   kubectl apply -f mongo-svc.yaml
kubectl apply -f backend-deploy.yaml
kubectl apply -f backend-svc.yaml
kubectl apply -f frontend-deploy.yaml
kubectl apply -f frontend-svc.yaml
kubectl apply -f ingress-web.yaml
kubectl get pods,svc,ing





---

