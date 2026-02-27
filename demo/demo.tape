Output demo/output/demo.mp4

Set Shell "bash"
Set FontSize 16
Set Width 1200
Set Height 800
Set Theme "Molokai"
Set TypingSpeed 40ms
Set Padding 20

# Show the project
Type "ls"
Enter
Sleep 2s

# Show the skills file
Type "cat skills.md"
Enter
Sleep 5s

# Run the demo
Type "npx tsx demo/multi-agent-workflow.ts"
Enter
Sleep 30s
