import torch
import torch.nn as nn
import timm

# Load DINOv2 backbone
model = timm.create_model('vit_base_patch14_dinov2.lvd142m', pretrained=True)

# Get feature dimension
in_features = model.num_features

# Replace head with binary classifier

#nn.Linear(in_features, 2)  # 2 = AI vs real

for param in model.parameters():
    param.requires_grad = False

model.head = nn.Sequential(
    nn.Linear(in_features, 256),
    nn.GELU(),
    nn.Dropout(0.4),
    nn.Linear(256, 2)
)

dino_model = model