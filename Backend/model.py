import torch
from PIL import Image
from torchvision import transforms

from load_model import load_model

# ImageNet normalization parameters for RGB images
IMAGENET_MEAN = [0.485, 0.456, 0.406]
IMAGENET_STD = [0.229, 0.224, 0.225]

_transform = transforms.Compose([
    transforms.Resize(560),
    transforms.CenterCrop(518),
    transforms.ToTensor(),
    transforms.Normalize(mean=IMAGENET_MEAN, std=IMAGENET_STD),
])

def evaluate_pil_image(image: Image.Image) -> dict:
    model = load_model()

    image = image.convert("RGB")
    tensor = _transform(image).unsqueeze(0)

    with torch.no_grad():
        logits = model(tensor)
        probs = torch.softmax(logits, dim=1)

    confidence, pred = torch.max(probs, dim=1)
    label = "AI Generated" if pred.item() == 0 else "Real"

    return {
        "label": label,
        "confidence": round(confidence.item(), 3),
    }


def evaluate_image(image_path: str) -> dict:
    image = Image.open(image_path).convert("RGB")
    return evaluate_pil_image(image)