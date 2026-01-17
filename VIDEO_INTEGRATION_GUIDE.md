# Video Integration Guide

## Summary
Replaced the "Testing Dashboard" placeholder box with a proper video player that will display `videos.mp4`.

## Changes Made

### 1. Added Video Import
```javascript
import demoVideo from '../videos.mp4';
```

### 2. Replaced Testing Dashboard Box
- **Old**: Static box with Clock icon and text
- **New**: Responsive video player with the following features:
  - Auto-play on page load
  - Looping video
  - Muted by default (for auto-play compatibility)
  - Responsive design with proper object-fit
  - Rounded corners with shadow
  - Fallback content if video fails to load

## Video Player Features

✅ **Auto-play**: Video starts automatically when page loads
✅ **Loop**: Video repeats continuously
✅ **Muted**: Muted by default (required for auto-play in most browsers)
✅ **playsInline**: Works properly on mobile devices
✅ **Responsive**: Adapts to container size (h-80, full width)
✅ **Styled**: Rounded corners, shadow, proper background
✅ **Fallback**: Shows placeholder if video fails to load

## How to Add Your Video

### Option 1: Add video to src folder (Recommended)
```bash
# Copy your video to the src folder
cp /path/to/your/videos.mp4 /home/sama/Desktop/Attendence/client/src/videos.mp4
```

### Option 2: Add video to public folder (Alternative)
If you prefer using the public folder:

1. Create a videos folder in public:
```bash
mkdir -p /home/sama/Desktop/Attendence/client/public/videos
cp /path/to/your/videos.mp4 /home/sama/Desktop/Attendence/client/public/videos/videos.mp4
```

2. Update the import in LandingPage.jsx:
```javascript
// Remove this line:
import demoVideo from '../videos.mp4';

// And in the video tag, change src to:
<source src="/videos/videos.mp4" type="video/mp4" />
```

## Video Format Requirements

### Recommended Format:
- **Format**: MP4 (H.264 codec)
- **Resolution**: 1280x720 (HD) or 1920x1080 (Full HD)
- **Aspect Ratio**: 16:9
- **File Size**: Under 10MB for fast loading
- **Duration**: 10-30 seconds recommended

### Converting Video (if needed):
If you need to convert your video to the right format:

```bash
# Using ffmpeg (install with: sudo dnf install ffmpeg)
ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 22 -c:a aac -b:a 128k videos.mp4
```

## Current Setup

### File Location:
```
/home/sama/Desktop/Attendence/client/src/videos.mp4
```

### Video Container Styling:
- Container: `h-80` (320px height)
- Background: Gradient from amber-100 to amber-200
- Padding: `p-4` (16px)
- Border Radius: `rounded-2xl` (16px)
- Video: `rounded-xl` with `shadow-2xl`

### Video Element Properties:
```jsx
<video 
  className="w-full h-full object-cover"
  autoPlay 
  loop 
  muted 
  playsInline
>
  <source src={demoVideo} type="video/mp4" />
</video>
```

## Customization Options

### Add Video Controls:
If you want users to control the video:
```jsx
<video 
  className="w-full h-full object-cover"
  controls  // Add this
  loop 
  muted 
  playsInline
>
```

### Change Video Size:
Modify the container height:
```jsx
// Smaller
<div className="... h-64"> {/* 256px */}

// Larger
<div className="... h-96"> {/* 384px */}
```

### Remove Auto-play:
```jsx
<video 
  className="w-full h-full object-cover"
  // Remove: autoPlay 
  controls  // Add controls instead
  loop 
  playsInline
>
```

### Add Poster Image:
Show a thumbnail before video plays:
```jsx
<video 
  className="w-full h-full object-cover"
  poster="/path/to/thumbnail.jpg"
  autoPlay 
  loop 
  muted 
  playsInline
>
```

## Testing Checklist

After adding your video file:

- [ ] Place `videos.mp4` in `/home/sama/Desktop/Attendence/client/src/`
- [ ] Restart the development server if needed
- [ ] Check browser console for any errors
- [ ] Verify video plays automatically
- [ ] Test on different screen sizes
- [ ] Check mobile compatibility

## Troubleshooting

### Video not showing?
1. Check if file exists: `ls -la /home/sama/Desktop/Attendence/client/src/videos.mp4`
2. Check browser console for errors
3. Verify video format is MP4
4. Try clearing browser cache

### Video not auto-playing?
- Make sure `muted` attribute is present (required by most browsers)
- Check browser auto-play policies
- Try adding `controls` to manually start

### Video too large?
- Compress the video using ffmpeg
- Consider using a shorter clip
- Optimize video bitrate

---

**Status**: ✅ Code Updated - Ready for Video File

Place your `videos.mp4` file in `/home/sama/Desktop/Attendence/client/src/` and the video will display automatically!
