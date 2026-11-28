from django import forms
from .models import UserProfile, Watch

class UserProfileForm(forms.ModelForm):
    class Meta:
        model = UserProfile
        fields = ['profile_image']

    def clean_profile_image(self):
        image = self.cleaned_data.get('profile_image')

        if not image:
            return image

        uploaded_image = self.files.get(self.add_prefix('profile_image'))

        if uploaded_image is None:
            return image

        allowed_types = ['image/jpeg', 'image/png']

        if uploaded_image.content_type not in allowed_types:
            raise forms.ValidationError("Only JPG, JPEG and PNG images are allowed.")

        if uploaded_image.size > 2 * 1024 * 1024:
            raise forms.ValidationError("Image size must not exceed 2 MB.")
        
        return image

class WatchForm(forms.ModelForm):
    class Meta:
        model = Watch
        fields = ['name', 'model', 'watch_type', 'price', 'serial_number']
