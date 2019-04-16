module.exports = {
    files: "docs-callbacks/*",
    from: /(api-[\w-.]+).md/g,
    to: "callbacks-$1"
}