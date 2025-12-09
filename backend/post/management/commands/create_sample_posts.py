from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from post.models import Category, Tag, Post
from django.utils import timezone
from datetime import timedelta
import random


class Command(BaseCommand):
    help = 'Creates sample blog posts for testing'

    def handle(self, *args, **kwargs):
        self.stdout.write('Creating sample data...')

        # Create superuser if not exists
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@example.com', 'admin123')
            self.stdout.write(self.style.SUCCESS('Created admin user (username: admin, password: admin123)'))

        # Get or create author
        author = User.objects.first()

        # Create categories
        categories_data = [
            {'name': 'Technology', 'description': 'Latest technology news and updates'},
            {'name': 'Business', 'description': 'Business insights and strategies'},
            {'name': 'Lifestyle', 'description': 'Lifestyle tips and trends'},
            {'name': 'Travel', 'description': 'Travel destinations and guides'},
            {'name': 'Health', 'description': 'Health and wellness articles'},
        ]

        categories = []
        for cat_data in categories_data:
            category, created = Category.objects.get_or_create(
                name=cat_data['name'],
                defaults={'description': cat_data['description']}
            )
            categories.append(category)
            if created:
                self.stdout.write(f'Created category: {category.name}')

        # Create tags
        tags_data = ['AI', 'Machine Learning', 'Web Development', 'Mobile Apps', 
                     'Cloud Computing', 'Cybersecurity', 'Entrepreneurship', 'Marketing',
                     'Finance', 'Wellness', 'Adventure', 'Food', 'Fashion', 'Fitness']

        tags = []
        for tag_name in tags_data:
            tag, created = Tag.objects.get_or_create(name=tag_name)
            tags.append(tag)
            if created:
                self.stdout.write(f'Created tag: {tag.name}')

        # Create blog posts
        posts_data = [
            {
                'title': 'The Future of Artificial Intelligence in 2025',
                'excerpt': 'Exploring the latest trends and innovations in AI technology that will shape our future.',
                'content': '''# The Future of AI

Artificial Intelligence continues to evolve at an unprecedented pace. In 2025, we're seeing remarkable advances across multiple domains.

## Key Developments

### 1. Natural Language Processing
The improvements in NLP have been extraordinary. Models can now understand context, emotion, and nuance with incredible accuracy.

### 2. Computer Vision
From autonomous vehicles to medical diagnostics, computer vision applications are transforming industries.

### 3. Generative AI
Creative AI tools are revolutionizing content creation, from art to music to writing.

## Impact on Society

The integration of AI into daily life is becoming seamless. Smart assistants, predictive analytics, and automated systems are enhancing productivity and quality of life.

## Challenges Ahead

While the potential is immense, we must address ethical considerations, privacy concerns, and ensure responsible AI development.

The future is bright, and AI will continue to be at the forefront of technological innovation.''',
                'category': 'Technology',
                'tags': ['AI', 'Machine Learning'],
            },
            {
                'title': 'Building Scalable Web Applications with Modern Frameworks',
                'excerpt': 'A comprehensive guide to creating robust and scalable web applications using the latest technologies.',
                'content': '''# Modern Web Development

Building scalable web applications requires careful planning and the right technology stack.

## Choosing the Right Framework

### Frontend Frameworks
- **React**: Component-based architecture with excellent ecosystem
- **Next.js**: Server-side rendering and static site generation
- **Vue**: Progressive framework with gentle learning curve

### Backend Solutions
- **Django**: Batteries-included Python framework
- **Node.js with Express**: JavaScript everywhere
- **FastAPI**: Modern Python API framework

## Best Practices

1. **Separation of Concerns**: Keep your code modular and maintainable
2. **API Design**: RESTful or GraphQL, consistency is key
3. **Database Optimization**: Index properly, cache wisely
4. **Security**: Never compromise on security measures
5. **Testing**: Write tests as you develop

## Performance Optimization

- Implement caching strategies
- Use CDN for static assets
- Optimize database queries
- Lazy load components
- Minimize bundle sizes

Success in web development comes from continuous learning and adaptation to new technologies.''',
                'category': 'Technology',
                'tags': ['Web Development', 'Cloud Computing'],
            },
            {
                'title': 'Entrepreneurship in the Digital Age: Starting Your Own Business',
                'excerpt': 'Essential strategies and insights for launching a successful startup in today\'s digital landscape.',
                'content': '''# Digital Entrepreneurship

Starting a business in the digital age offers unprecedented opportunities and unique challenges.

## Foundation Steps

### 1. Identify Your Niche
Find a problem worth solving. The best businesses address real pain points.

### 2. Validate Your Idea
Don't build in isolation. Talk to potential customers, run surveys, create MVPs.

### 3. Build Your Team
Surround yourself with talented, passionate people who share your vision.

## Digital Marketing Essentials

- **Content Marketing**: Provide value before asking for sales
- **Social Media**: Build authentic connections with your audience
- **SEO**: Make sure people can find you
- **Email Marketing**: Still one of the highest ROI channels

## Financial Planning

Bootstrap or seek investment? Each path has its merits. Understand your burn rate, revenue projections, and path to profitability.

## Scaling Considerations

As you grow, systems and processes become crucial. Document everything, automate where possible, and maintain your company culture.

Remember: Entrepreneurship is a marathon, not a sprint. Stay focused, stay resilient, and keep learning.''',
                'category': 'Business',
                'tags': ['Entrepreneurship', 'Marketing'],
            },
            {
                'title': 'Exploring Hidden Gems: Off-the-Beaten-Path Travel Destinations',
                'excerpt': 'Discover amazing travel destinations that haven\'t been overrun by tourists yet.',
                'content': '''# Hidden Travel Treasures

Tired of crowded tourist destinations? Here are some incredible places that offer authentic experiences.

## Europe's Secret Spots

### Slovenia
This small country offers stunning Alpine scenery, charming medieval towns, and the magical Lake Bled.

### Albania
Beautiful beaches, ancient ruins, and incredibly low costs make Albania a budget traveler's dream.

## Asia's Hidden Wonders

### Bhutan
The Land of the Thunder Dragon limits tourism to preserve its culture and environment.

### Laos
Peaceful Buddhist temples, lush jungles, and the mighty Mekong River await.

## South America

### Colombia
Beyond the stereotypes lies a country of incredible biodiversity and warm hospitality.

### Uruguay
Pristine beaches, charming colonial towns, and excellent wine regions.

## Travel Tips

- Learn basic local phrases
- Respect local customs and traditions
- Support local businesses
- Leave no trace

Adventure awaits those willing to explore beyond the guidebooks!''',
                'category': 'Travel',
                'tags': ['Adventure'],
            },
            {
                'title': 'The Science of Sleep: Optimizing Your Rest for Better Health',
                'excerpt': 'Understanding sleep cycles and implementing strategies for better, more restorative sleep.',
                'content': '''# Mastering Sleep

Quality sleep is fundamental to health, productivity, and overall well-being.

## Understanding Sleep Cycles

Sleep consists of multiple cycles, each lasting about 90 minutes:
- **Stage 1-2**: Light sleep, transition phase
- **Stage 3**: Deep sleep, physical recovery
- **REM**: Rapid Eye Movement, mental processing and dreams

## Creating the Perfect Sleep Environment

### Temperature
Keep your bedroom cool, ideally between 60-67°F (15-19°C).

### Darkness
Use blackout curtains and remove electronic lights.

### Sound
White noise can mask disruptive sounds. Silence or consistent sound is ideal.

## Healthy Sleep Habits

1. **Consistent Schedule**: Go to bed and wake up at the same time
2. **Wind-Down Routine**: 30-60 minutes of relaxing activities
3. **Limit Screen Time**: Blue light suppresses melatonin
4. **Watch Your Diet**: Avoid heavy meals, caffeine, and alcohol before bed
5. **Exercise**: Regular physical activity improves sleep quality

## When to Seek Help

If you experience persistent insomnia, sleep apnea symptoms, or excessive daytime sleepiness, consult a healthcare provider.

Prioritize sleep—it's not a luxury, it's a necessity for optimal health.''',
                'category': 'Health',
                'tags': ['Wellness', 'Fitness'],
            },
            {
                'title': 'Cybersecurity Essentials for Small Businesses',
                'excerpt': 'Protect your business from cyber threats with these essential security practices.',
                'content': '''# Cybersecurity for Business

Small businesses are increasingly targeted by cybercriminals. Here's how to protect your organization.

## Common Threats

- **Phishing**: Fraudulent emails designed to steal credentials
- **Ransomware**: Malware that encrypts your data
- **DDoS Attacks**: Overwhelming your servers
- **Insider Threats**: Risks from within your organization

## Essential Security Measures

### 1. Strong Password Policies
- Minimum 12 characters
- Use password managers
- Enable multi-factor authentication

### 2. Regular Updates
Keep all software, operating systems, and applications updated.

### 3. Employee Training
Your team is your first line of defense. Regular security awareness training is crucial.

### 4. Data Backups
Follow the 3-2-1 rule: 3 copies, 2 different media, 1 offsite.

### 5. Network Security
- Use firewalls
- Encrypt sensitive data
- Secure Wi-Fi networks
- Segment your network

## Incident Response Plan

Have a plan for when (not if) a security incident occurs:
1. Identify and contain the threat
2. Assess the damage
3. Notify affected parties
4. Recover and restore systems
5. Learn and improve

Prevention is always cheaper than recovery. Invest in cybersecurity now.''',
                'category': 'Technology',
                'tags': ['Cybersecurity', 'Cloud Computing'],
            },
            {
                'title': 'Sustainable Fashion: Making Conscious Clothing Choices',
                'excerpt': 'How to build a sustainable wardrobe and support ethical fashion brands.',
                'content': '''# Sustainable Fashion Movement

The fashion industry has a significant environmental impact. Here's how to make more conscious choices.

## The Problem

- Fast fashion creates enormous waste
- Water pollution from textile dyeing
- Poor labor conditions in manufacturing
- Excessive carbon emissions

## Building a Sustainable Wardrobe

### Quality Over Quantity
Invest in well-made pieces that last years, not months.

### Timeless Style
Choose classic designs over trendy items that quickly go out of style.

### Natural Materials
Look for:
- Organic cotton
- Linen
- Wool
- Tencel

## Ethical Brands to Support

Research brands that:
- Pay fair wages
- Use sustainable materials
- Maintain transparent supply chains
- Minimize environmental impact

## Extend Clothing Life

- Proper care and washing
- Repair instead of replace
- Upcycle and repurpose
- Donate or sell unwanted items

## Second-Hand Shopping

Thrift stores, vintage shops, and online platforms offer great sustainable options.

Every purchase is a vote for the kind of world you want to live in. Choose wisely.''',
                'category': 'Lifestyle',
                'tags': ['Fashion'],
            },
            {
                'title': 'Mobile App Development: Native vs Cross-Platform',
                'excerpt': 'Comparing different approaches to mobile app development to help you choose the right path.',
                'content': '''# Mobile Development Decisions

Should you build native or go cross-platform? Each approach has its strengths.

## Native Development

### iOS (Swift/SwiftUI)
**Pros:**
- Best performance
- Full access to device features
- Excellent tooling with Xcode

**Cons:**
- iOS only
- Steeper learning curve
- Higher development cost

### Android (Kotlin)
**Pros:**
- Optimal performance
- Native UI/UX
- Direct access to Android features

**Cons:**
- Android only
- Device fragmentation challenges

## Cross-Platform Solutions

### React Native
**Pros:**
- Write once, deploy everywhere
- Large community
- Hot reload for faster development

**Cons:**
- Performance limitations
- Platform-specific code sometimes needed

### Flutter
**Pros:**
- Fast development with hot reload
- Beautiful, customizable UI
- Single codebase

**Cons:**
- Larger app size
- Younger ecosystem

## Making the Choice

Consider:
1. **Budget**: Cross-platform is generally cheaper initially
2. **Performance**: Native wins for complex apps
3. **Timeline**: Cross-platform can be faster
4. **Team expertise**: Use what your team knows
5. **App complexity**: Simple apps work well cross-platform

There's no one-size-fits-all answer. Evaluate your specific needs and constraints.''',
                'category': 'Technology',
                'tags': ['Mobile Apps', 'Web Development'],
            },
        ]

        # Create posts
        for i, post_data in enumerate(posts_data):
            category = Category.objects.get(name=post_data['category'])
            published_at = timezone.now() - timedelta(days=random.randint(1, 30))

            post, created = Post.objects.get_or_create(
                title=post_data['title'],
                defaults={
                    'excerpt': post_data['excerpt'],
                    'content': post_data['content'],
                    'author': author,
                    'category': category,
                    'status': 'published',
                    'published_at': published_at,
                }
            )

            if created:
                # Add random tags
                post_tags = [Tag.objects.get(name=tag_name) for tag_name in post_data['tags']]
                post.tags.set(post_tags)
                self.stdout.write(self.style.SUCCESS(f'Created post: {post.title}'))

        self.stdout.write(self.style.SUCCESS('Sample data created successfully!'))
