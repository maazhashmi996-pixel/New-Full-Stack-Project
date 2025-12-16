import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: 'http://localhost:3000/', lastModified: new Date() },
        { url: 'http://localhost:3000/Blog', lastModified: new Date() },
        { url: 'http://localhost:3000/blog1', lastModified: new Date() },
        { url: 'http://localhost:3000/blog2', lastModified: new Date() },
        { url: 'http://localhost:3000/blog3', lastModified: new Date() },
    ]
}
``